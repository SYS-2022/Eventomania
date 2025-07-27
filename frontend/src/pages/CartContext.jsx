import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});
  const [userId, setUserId] = useState(undefined);
  const [role, setRole] = useState('user');
 // 🛠 undefined means "not yet determined"

  // ✅ Get current user & listen for auth changes
  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          console.log("🔑 Auth session restored:", session.user.id);
          setUserId(session.user.id);
          setRole(session.user.user_metadata?.role || 'user'); 
        } else {
          console.warn("⚠️ No active session");
          setUserId(null);
        }
      }
    );

    // Check immediately too (on first mount)
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        console.log("👤 User found on mount:", data.user.id);
        setUserId(data.user.id);
        setRole(data.user.user_metadata?.role || 'user');
      } else {
        console.warn("⚠️ User not logged in on mount");
        setUserId(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // ✅ Fetch cart from Supabase on login
  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) return;
      console.log("🔄 Fetching cart for user:", userId);

      const { data, error } = await supabase
        .from('cartitems')
        .select('*')
        .eq('user_id', userId);

      if (error) {
        console.error('❌ Error fetching cart:', error.message);
        return;
      }

      console.log("📦 Cart from Supabase:", data);

      const loadedCart = {};
      data.forEach(item => {
        loadedCart[item.item_id] = item.quantity;
      });

      setCart(loadedCart);
    };

    if (userId) fetchCart();
  }, [userId]);

  // ✅ Sync to Supabase
  const syncToSupabase = async (item_id, quantity) => {
    if (!userId) {
      console.warn("⛔ Tried to sync before userId was set");
      return;
    }
    console.log("⬆️ Syncing item ${item_id} qty ${quantity} to Supabase...");

    const { error } = await supabase
      .from('cartitems')
      .upsert(
        {
          user_id: userId,
          item_id,
          quantity,
          role: role || 'user'
        },
        {
          onConflict: ['user_id', 'item_id']
        }
      );

    if (error) {
      console.error("❌ Sync error:", error.message);
    } else {
      console.log("✅ Sync success");
    }
  };

  const deleteFromSupabase = async (item_id) => {
    if (!userId) {
      console.warn("⛔ Tried to delete before userId was set");
      return;
    }
    console.log("🗑️ Removing item ${item_id} from Supabase...");

    const { error } = await supabase
      .from('cartitems')
      .delete()
      .eq('user_id', userId)
      .eq('item_id', item_id);

    if (error) console.error("❌ Delete error:", error.message);
    else console.log("✅ Deleted from Supabase");
  };

  // ✅ Cart actions
  const addToCart = (item) => {
    if (!userId) {
      console.warn("⛔ Cannot add to cart: user not logged in yet");
      return;
    }

    console.log("🛒 Adding to cart:", item);

    const updatedQty = (cart[item.id] || 0) + 1;
    const updatedCart = { ...cart, [item.id]: updatedQty };
    setCart(updatedCart);
    syncToSupabase(item.id, updatedQty);
  };

  const increaseQuantity = (id) => {
    if (!userId) return;
    const updated = { ...cart, [id]: (cart[id] || 0) + 1 };
    setCart(updated);
    syncToSupabase(id, updated[id]);
  };

  const decreaseQuantity = (id) => {
    if (!userId) return;

    const updated = { ...cart };
    if (!updated[id]) return;

    if (updated[id] === 1) {
      delete updated[id];
      deleteFromSupabase(id);
    } else {
      updated[id] -= 1;
      syncToSupabase(id, updated[id]);
    }

    setCart(updated);
  };

  const removeFromCart = (id) => {
    if (!userId) return;
    const updated = { ...cart };
    delete updated[id];
    setCart(updated);
    deleteFromSupabase(id);
  };

  // ✅ Optional: don't render children until auth check is complete
  if (userId === undefined) return null;

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeFromCart,
      role 
    }}>
      {children}
    </CartContext.Provider>
  );
}
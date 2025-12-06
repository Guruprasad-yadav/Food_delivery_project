import { createContext, useEffect, useState } from "react"; // ఉపయోగించి మనం ఒక గ్లోబల్ డేటా స్టోర్ (Store) తయారు చేయవచ్చు.ఈ డేటాను ఏ కంపోనెంట్ అయినా directగా access చేసుకోగలదు.
import { food_list } from "../assets/assets";

export const StoreContext=createContext(null) //అంటే మొదట లోపల ఏ డేటా లేదు)

const StoreContextProvider=(props)=>{

    const [cartItems,setCartItems]=useState({});

    const addToCart=(itemId)=>{
        if(!cartItems[itemId]) {    //if cartItems lo new entry or cartItems lo lekunte 
            setCartItems((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
    }
    const removeFromCart=(itemId)=> {
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }

    const getTotalCartAmount=()=>{
        let totalAmount=0;
        for(const item in cartItems) {
            if(cartItems[item]>0) {
                let itemInfo=food_list.find((product)=>product._id===item);
                totalAmount+=itemInfo.price*cartItems[item]
            }
        }
        return totalAmount
    }

    const contextvalue={
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
    }
    return (
        <StoreContext.Provider value={contextvalue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider
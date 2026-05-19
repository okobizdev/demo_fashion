"use client";
import React, { useEffect, useState } from "react";
import CheckOutForm from "../CheckOutForm/CheckOutForm";
import CartOverView from "../CartOverView/CartOverView";
import { TProduct } from "@/types";
import { getUser } from "@/services/auth";
import { getCartProducts } from "@/services/cart";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const MainCheckOut = () => {
  // ============
  const [products, setProducts] = useState<TProduct | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [shipping, setShipping] = useState(0);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = await getUser();
        const userId = user?.id;
        const products = await getCartProducts(userId, coupon || "");
        if (products?.message?.toLowerCase().includes("sorry")) {
          Swal.fire({
            icon: "error",
            title: products.message,
            showConfirmButton: false,
            timer: 2000,
          });
          // toast.error(products.message);
        } else {
          Swal.fire({
            icon: "success",
            title: products?.message || "Products fetched successfully",
            showConfirmButton: false,
            timer: 2000,
          });
          // toast.success(products?.message || "Products fetched successfully");
        }

        // set state here if needed
        setUserId(userId ?? null);
        setProducts(products);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [coupon]);
  // ============

  return (
    <div className="min-h-screen">
      <div className="bg-[#F7F7F8] py-8">
        <h2 className="Container mx-10 text-xl font-bold tracking-wide">
          Checkout
        </h2>
      </div>
      {products && (
        <div className="flex lg:flex-row flex-col-reverse  Container mx-10 my-20 xl:gap-30 gap-8 relative">
          <div className="lg:w-3/5 w-full">
            {products && (
              <CheckOutForm
                products={products}
                userRef={String(userId)}
                shipping={shipping}
                setShipping={setShipping}
                setCoupon={setCoupon}
              />
            )}
          </div>
          <div className="lg:w-2/5 w-full">
            <CartOverView products={products?.data} shipping={shipping} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MainCheckOut;

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
// import { useToast } from "@/components/ui/use-toast";
import Swal from "sweetalert2";
import { fileUrlGenerator, makeFormData } from "@/utils/helpers";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "./action";
// import { useStore } from "@/hooks/store/use-store";
// import { useBranch } from "@/hooks/store/use-branch";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { saveAuthData } from "@/utils/auth";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  // const { toast } = useToast();

  const formSchema = z.object({
    email: z.string().email(),
    password: z.string(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // const data = makeFormData(values);
    setLoading(true);
    try {
      const loggedIn = await loginUser(values);
      const { accessToken, refreshToken, user } = loggedIn.data.data;
      // console.log(loggedIn, "logged in from page?????????????");
      // console.log(
      //   { accessToken: accessToken, refreshToken: refreshToken, user: user },
      //   "data from login....."
      // );

      if (loggedIn.success) {
        saveAuthData(loggedIn.data.data);
        Swal.fire({
          icon: "success",
          title: "Login Successful!",
          showConfirmButton: false,
          timer: 3000,
        });

        router.push("/dashboard");
      }
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Login Failed!",
        text: error?.message || "Something went wrong",
        timer: 3000,
        showConfirmButton: false,
      });
    }
    setLoading(false);
  };

  return (
    <div className="h-screen flex">
      <div className="flex w-1/2 bg-gradient-to-tr from-blue-800 to-purple-700 i justify-around items-center">
        <div>
          <h1 className="text-white font-bold text-4xl font-sans">
            Fashion-anarkali
          </h1>
          <p className="text-white mt-1">
            Admin panel. you call handle all content from here.
          </p>
          <p className="text-gray-200 text-sm mt-1 tracking-widest">
            <Link href="">
              Developed by <strong>okobiz</strong>
            </Link>
          </p>
        </div>
      </div>
      <div className="flex w-1/2 justify-center items-center bg-white">
        <form className="bg-white" onSubmit={form.handleSubmit(onSubmit)}>
          <h1 className="text-gray-800 font-bold text-2xl mb-1">
            Hello Again!
          </h1>
          <p className="text-sm font-normal text-gray-600 mb-7">Welcome Back</p>
          <Form {...form}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center border-2  px-3 rounded-2xl mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                    <FormControl className="w-full">
                      <Input
                        className="pl-2 bg-white border-none outline-none focus:outline-none focus:ring-0"
                        placeholder="email address"
                        {...field}
                      />
                    </FormControl>
                  </div>
                  <FormDescription className="text-red-400 text-xs">
                    {form.formState.errors.email?.message}
                  </FormDescription>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center border-2  px-3 rounded-2xl mb-4 relative">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clip-rule="evenodd"
                      />
                    </svg>

                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="******"
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-2 text-gray-500"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {showPassword ? (
                            <EyeOff size={20} />
                          ) : (
                            <Eye size={20} />
                          )}
                        </button>
                      </div>
                    </FormControl>
                  </div>

                  <FormDescription className="text-red-400 text-xs">
                    {form.formState.errors.password?.message}
                  </FormDescription>
                </FormItem>
              )}
            />
          </Form>
          <Button
            loading={loading}
            type="submit"
            className="w-full bg-indigo-600 rounded-2xl text-white"
          >
            Login
          </Button>
          <Link
            href="/forgot-password"
            className="text-sm ml-2 hover:text-blue-500 cursor-pointer"
          >
            Forgot Password ?
          </Link>
        </form>
      </div>
    </div>
  );
}

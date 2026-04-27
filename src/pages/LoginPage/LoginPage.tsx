import { useState } from "react";

import { observer } from "mobx-react-lite";

import authStore from "@/stores/auth.store";

import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = observer(() => {
  const navigate = useNavigate();

  const loginSchema = z.object({
    email: z.email("Введите корректный email"),
    password: z.string().min(6, "Пароль минимум 6 символов"),
  });

  type LoginForm = z.infer<typeof loginSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const submit = async (data: LoginForm) => {
    await authStore.login(data.email, data.password);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-[420px] rounded-2xl">
        <CardContent className="space-y-4 p-8">
          <h1 className="text-2xl font-bold">Вход</h1>

          <form onSubmit={handleSubmit(submit)} className="space-y-4">
            <div>
              <Input
                placeholder="Email"
                {...register("email", {
                  required: "Email обязателен",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Неверный формат email",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1 ml-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Input
                type="password"
                placeholder="Password"
                {...register("password", { required: "Пароль обязателен" })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1 ml-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Загрузка..." : "Войти"}
            </Button>
          </form>
          <div className="text-center text-sm">
            Нет аккаунта?{" "}
            <Link to="/register" className="font-medium underline">
              Зарегистрироваться
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

export default LoginPage;

import { observer } from "mobx-react-lite";
import authStore from "@/stores/auth.store";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const RegisterPage = observer(() => {
  const navigate = useNavigate();

  const registerSchema = z.object({
    email: z.email("Введите корректный email"),
    userName: z.string().min(3, "Минимум 3 символа"),
    password: z.string().min(6, "Пароль минимум 6 символов"),
  });

  type RegisterForm = z.infer<typeof registerSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const submit = async (data: RegisterForm) => {
    try {
      await authStore.createUser(data.email, data.password, data.userName);

      toast.success("Аккаунт создан");

      navigate("/login");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Ошибка регистрации");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-[420px] rounded-2xl">
        <CardContent className="space-y-4 p-8">
          <h1 className="text-2xl font-bold">Регистрация</h1>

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
                placeholder="Имя пользователя"
                {...register("userName", {
                  required: "Имя пользователя обязательно",
                })}
              />
              {errors.userName && (
                <p className="text-red-500 text-sm mt-1 ml-1">
                  {errors.userName.message}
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
              {isSubmitting ? "Загрузка..." : "Зарегистрироваться"}
            </Button>
          </form>
          <div className="text-center text-sm">
            Уже есть аккаунт?{" "}
            <Link to="/login" className="font-medium underline">
              Войти
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

export default RegisterPage;

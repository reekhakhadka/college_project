import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { loginAction } from "../redux/slices/AuthSlice";
import { useNavigate } from "react-router-dom";

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log("Form Data:", data);
        dispatch(loginAction({ data, navigate }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-sm bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
                <h2 className="text-3xl font-semibold text-gray-800 mb-7 text-center">
                    Login
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* EMAIL */}
                    <div className="flex flex-col">
                        <label className="text-gray-700 text-sm font-medium mb-1">
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            className={`w-full px-4 py-2.5 text-amber-800 bg-gray-50 border rounded-lg transition-all duration-200 
                                focus:bg-white focus:border-blue-500 focus:ring-4 
                                ${
                                    errors.email
                                        ? "border-red-500 ring-red-200"
                                        : "border-gray-300 ring-blue-200"
                                }`}
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: "Invalid email format",
                                },
                            })}
                        />

                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div className="flex flex-col">
                        <label className="text-gray-700 text-sm font-medium mb-1">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="••••••••"
                            className={`w-full px-4 py-2.5 text-amber-800 bg-gray-50 border rounded-lg transition-all duration-200 
                                focus:bg-white focus:border-blue-500 focus:ring-4
                                ${
                                    errors.password
                                        ? "border-red-500 ring-red-200"
                                        : "border-gray-300 ring-blue-200"
                                }`}
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message:
                                        "Password must be at least 6 characters",
                                },
                            })}
                        />

                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2.5 rounded-lg 
                        hover:bg-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;

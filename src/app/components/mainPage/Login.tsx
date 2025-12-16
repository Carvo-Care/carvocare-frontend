"use client";

import { FormEvent, useState } from "react";
import SignUp from "./SignUp";
import ForgotPassword from "./ForgotPassword";
import { loginUser } from "@/app/services/UserRegisterAndLoginServices";
import {useRouter} from "next/navigation";
import ErrorPopUp from "@/app/components/ErrorPopuUp";
import { Eye, EyeOff } from "lucide-react";
import { setUserInfo } from "@/app/lib/cookies";

type View = "intro" | "login" | "signup" | "forgot-password";

export default function Login() {
	const [view, setView] = useState<View>("intro");
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [message, setMessage] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [showSuccess, setShowSuccess] = useState(false);
	const [errorPopup, setErrorPopup] = useState({ open: false, message: "", type: "error" as "error" | "success" | "warning" | "info" });
	const router= useRouter();

	const redirectUser = (role:string)=>{
		// Backend sends "Admin", "Customer", "Employee" (capitalized)
		if(role === "Admin"){
			router.push("/admin");
		}else if (role === "Customer"){
			router.push("/customer");
		}else if (role === "Employee"){
			router.push("/employee/dashboard");
		}else{
			router.push("/");
		}
	}
	
	const handleLogin = async (e: FormEvent) => {
		e.preventDefault();
		if (!username || !password) {
			setErrorPopup({ open: true, message: "Please enter both username and password.", type: "warning" });
			return;
		}

		setIsLoading(true);
		setMessage("Trying to log in…");
		const loginData = { email: username, password };

		try {
			const response = await loginUser(loginData);

			if (response && response.token) {
				// Show success message with fade-in animation
				setMessage("Login Successful!");
				setShowSuccess(true);
				
				// Store user info in secure cookie
				setUserInfo({
					userId: response.userId,
					fullName: response.fullName,
					email: response.email,
					role: response.role,
				}, 3600); // 1 hour expiry
				
				// Also store in localStorage for compatibility
				localStorage.setItem('userInfo', JSON.stringify({
					userId: response.userId,
					fullName: response.fullName,
					email: response.email,
					role: response.role,
				}));
				localStorage.setItem('authToken', response.token);
				localStorage.setItem('userRole', response.role);
				localStorage.setItem('userId', response.userId.toString());
				
				// Wait for animation to complete, then redirect

				// Show success message briefly, then redirect quickly
				setMessage("Login Successful!");
				setShowSuccess(true);
				setTimeout(() => {
					redirectUser(response.role);
				}, 500); 
			} else {
				setErrorPopup({ open: true, message: "Login failed. Please try again.", type: "error" });
				setMessage(null);
				setIsLoading(false);
			}
		} catch (error: any) {
			setErrorPopup({ open: true, message: error.message || "An error occurred. Please try again.", type: "error" });
			setMessage(null);
			setIsLoading(false);
		}
	};


	if (view === "signup") {
		return (
			<div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4 py-12">
				<SignUp onBackToLogin={() => setView("login")} />
			</div>
		);
	}

	if (view === "forgot-password") {
		return (
			<div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4 py-12">
				<ForgotPassword onBackToLogin={() => setView("login")} />
			</div>
		);
	}

	return (
		<main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4 relative overflow-hidden">
			{/* Background automotive pattern */}
			<div className="absolute inset-0 opacity-5">
				<div className="absolute top-20 left-20 w-32 h-32 border border-orange-500 rounded-full"></div>
				<div className="absolute top-40 right-32 w-24 h-24 border border-orange-500 rounded-full"></div>
				<div className="absolute bottom-32 left-40 w-16 h-16 border border-orange-500 rounded-full"></div>
			</div>
			
			<div className="w-full max-w-md relative z-10">
				{view === "intro" ? (
					<section className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 p-8 text-center">
						{/* Logo/Brand */}
						<div className="flex items-center justify-center mb-6">
							<div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mr-3">
								<svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
									<path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
								</svg>
							</div>
							<h1 className="text-3xl font-bold text-white">
								Car<span className="text-orange-500">vo</span>
							</h1>
						</div>
						
						<h2 className="text-xl font-semibold text-gray-200 mb-4">
							Auto Service Management System
						</h2>
						<p className="text-gray-400 leading-relaxed mb-6">
							Streamline your automotive service operations with our comprehensive management platform. 
							From service scheduling to customer management, Carvo delivers professional-grade tools 
							for modern auto service centers.
						</p>
						
						{/* Stats */}
						<div className="grid grid-cols-3 gap-4 mb-8 py-6 border-t border-b border-gray-700/50">
							<div className="text-center">
								<div className="text-2xl font-bold text-orange-500">500+</div>
								<div className="text-xs text-gray-400 uppercase tracking-wide">Services</div>
							</div>
							<div className="text-center">
								<div className="text-2xl font-bold text-orange-500">24/7</div>
								<div className="text-xs text-gray-400 uppercase tracking-wide">Support</div>
							</div>
							<div className="text-center">
								<div className="text-2xl font-bold text-orange-500">99%</div>
								<div className="text-xs text-gray-400 uppercase tracking-wide">Uptime</div>
							</div>
						</div>
						
						<button
							className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-sm px-6 py-3 shadow-lg hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-800"
							onClick={() => setView("login")}
						>
							<svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
							</svg>
							Get Started
						</button>
					</section>
				) : (
					<section className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 p-8">
						<div className="flex items-center justify-center mb-6">
							<div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mr-2">
								<svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
									<path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
								</svg>
							</div>
							<h2 className="text-2xl font-bold text-white">
								Car<span className="text-orange-500">vo</span>
							</h2>
						</div>
						
						<h3 className="text-lg font-semibold text-gray-200 text-center mb-2">Welcome Back</h3>
						<p className="text-sm text-gray-400 text-center mb-6">
							Sign in to access your dashboard
						</p>

						<form onSubmit={handleLogin} className="space-y-5">
							{message && (
								<div 
									className={`rounded-lg px-4 py-3 text-sm border transition-all duration-500 ease-in-out transform ${
										showSuccess 
											? 'opacity-100 translate-y-0 scale-100' 
											: 'opacity-0 -translate-y-2 scale-95'
									} ${
										message.includes('Successful') 
											? 'bg-gradient-to-r from-green-900/80 to-green-800/80 text-green-300 border-green-700 shadow-lg shadow-green-900/50' 
											: message.includes('error') || message.includes('failed')
											? 'bg-red-900/50 text-red-400 border-red-800'
											: 'bg-blue-900/50 text-blue-400 border-blue-800'
									}`}
								>
									<div className="flex items-center justify-center">
										{message.includes('Successful') && (
											<svg className="w-5 h-5 mr-2 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
											</svg>
										)}
										<span className="font-medium">{message}</span>
										{message.includes('Successful') && (
											<span className="ml-2 inline-flex">
												<span className="animate-pulse">.</span>
												<span className="animate-pulse animation-delay-200">.</span>
												<span className="animate-pulse animation-delay-400">.</span>
											</span>
										)}
									</div>
								</div>
							)}
							
							<div>
								<label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
									Username / Email
								</label>
								<input
									id="username"
									type="text"
									value={username}
									onChange={(e) => setUsername(e.target.value)}
									placeholder="Enter your username or email"
									className="w-full rounded-xl border border-gray-600 bg-gray-700/50 backdrop-blur-sm px-4 py-3 text-gray-200 placeholder:text-gray-500 shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 focus:bg-gray-700 transition-all duration-200"
								/>
							</div>
							
							<div>
								<label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
									Password
								</label>
								<div className="relative">
									<input
										id="password"
										type={showPassword ? "text" : "password"}
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										placeholder="••••••••••••"
										className="w-full rounded-xl border border-gray-600 bg-gray-700/50 backdrop-blur-sm px-4 py-3 pr-12 text-gray-200 placeholder:text-gray-500 shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 focus:bg-gray-700 transition-all duration-200"
									/>
									<button
										type="button"
										onClick={() => setShowPassword(!showPassword)}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 focus:outline-none transition-colors"
										aria-label={showPassword ? "Hide password" : "Show password"}
									>
										{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
									</button>
								</div>
							</div>
							
							<button
								type="submit"
								disabled={isLoading}
								className={`w-full rounded-xl font-semibold px-4 py-3 shadow-lg transform transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-gray-800 ${
									isLoading 
										? 'bg-gray-600 cursor-not-allowed' 
										: 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 hover:scale-105'
								}`}
							>
								{isLoading ? (
									<span className="flex items-center justify-center">
										<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
											<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
											<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
										</svg>
										{message?.includes('Successful') ? 'Logging You In...' : 'Signing In...'}
									</span>
								) : (
									'Sign In'
								)}
							</button>

							{/* Forgot Password Link */}
							<div className="text-center">
								<button
									type="button"
									onClick={() => setView("forgot-password")}
									className="text-sm text-gray-400 hover:text-orange-400 transition-colors duration-200"
								>
									Forgot Password?
								</button>
							</div>
						</form>

						<div className="mt-6 text-center">
							<div className="relative">
								<div className="absolute inset-0 flex items-center">
									<div className="w-full border-t border-gray-600"></div>
								</div>
								<div className="relative flex justify-center text-xs">
									<span className="bg-gray-800 px-4 text-gray-400 uppercase tracking-wide">New to Carvo?</span>
								</div>
							</div>
							
							<button
								className="mt-4 font-medium text-orange-400 hover:text-orange-300 transition-colors duration-200 flex items-center justify-center w-full"
								onClick={() => setView("signup")}
							>
								<svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
								</svg>
								Create New Account
							</button>
						</div>
					</section>
				)}
			</div>
			<ErrorPopUp
				open={errorPopup.open}
				onClose={() => setErrorPopup({ ...errorPopup, open: false })}
				message={errorPopup.message}
				type={errorPopup.type}
			/>
		</main>
	);
}
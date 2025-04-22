import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { XCircle, Mail, Lock, User, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function RegistrationForm() {
  return (
    <div className="flex flex-col">
      <div className="fixed inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 opacity-80" />
      <Card className="relative w-full max-w-md mx-auto overflow-hidden rounded-xl shadow-xl border-0">
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-8 w-8 bg-gray-100/10 hover:bg-gray-100/20"
          >
            <XCircle className="h-4 w-4 text-gray-800" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <CardHeader className="pt-8 pb-6">
          <CardTitle className="text-3xl font-bold text-center">
            Register
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8">
          <div className="flex justify-center mb-8">
            <div className="relative w-[220px] h-[160px]">
              <Image
                src="/images/signup-image.svg"
                alt="register-bg"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <Label htmlFor="firstName" className="sr-only">
                  First Name
                </Label>
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  id="firstName"
                  type="text"
                  placeholder="First Name"
                  className="pl-10 py-6 bg-gray-50 border-gray-200"
                  required
                />
              </div>

              <div className="relative">
                <Label htmlFor="lastName" className="sr-only">
                  Last Name
                </Label>
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  id="lastName"
                  type="text"
                  placeholder="Last Name"
                  className="pl-10 py-6 bg-gray-50 border-gray-200"
                  required
                />
              </div>
            </div>

            <div className="relative">
              <Label htmlFor="phone" className="sr-only">
                Phone Number
              </Label>
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="Phone Number"
                className="pl-10 py-6 bg-gray-50 border-gray-200"
                required
              />
            </div>

            <div className="relative">
              <Label htmlFor="email" className="sr-only">
                Email Address
              </Label>
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <Input
                id="email"
                type="email"
                placeholder="Email Address"
                className="pl-10 py-6 bg-gray-50 border-gray-200"
                required
              />
            </div>

            <div className="relative">
              <Label htmlFor="password" className="sr-only">
                Password
              </Label>
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                className="pl-10 py-6 bg-gray-50 border-gray-200"
                required
              />
            </div>

            <div className="relative">
              <Label htmlFor="confirmPassword" className="sr-only">
                Confirm Password
              </Label>
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                className="pl-10 py-6 bg-gray-50 border-gray-200"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-6 font-medium rounded-md"
            >
              Register
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Or register with
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full flex items-center justify-center gap-2 py-5 border-gray-300 hover:bg-gray-50"
            >
              <Image
                src="/icons/google-icon.svg"
                alt="google"
                width={18}
                height={18}
              />
              Continue with Google
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?
              <Link
                href="login"
                className="ml-1 font-medium text-blue-500 hover:text-blue-700"
              >
                Login Here
              </Link>
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between px-8 py-4 border-t border-gray-100 text-xs text-gray-500">
          <Link href="#" className="hover:text-gray-900">
            Terms and condition
          </Link>
          <Link href="#" className="hover:text-gray-900">
            Privacy Policy
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  User,
  Briefcase,
  MapPin,
  DollarSign,
  Globe,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import UserMenu from "@/components/common/user-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    {
      name: "Tours",
      href: "/tours",
      submenu: [
        {
          name: "All Packages",
          href: "/tours",
          icon: <MapPin size={16} />,
        },
        {
          name: "Categories",
          href: "/tours/categories",
          icon: <Globe size={16} />,
        },
        {
          name: "Destinations",
          href: "/tours/destinations",
          icon: <MapPin size={16} />,
        },
      ],
    },
    { name: "Services", href: "/services" },
    { name: "Plans", href: "/plans" },
    { name: "Blog", href: "/blogs" },
    // Conditional links for logged-in users
    ...(user
      ? [
          { name: "My Bookings", href: "/my-bookings" },
          { name: "Tickets", href: "/tickets" },
        ]
      : []),
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-primary/90 to-secondary/90 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 text-sm text-center">
          <span className="text-xs sm:text-1xl font-medium">
            🎉 Register now and get 10% off on your first tour package!
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
            : "bg-background",
        )}
      >
        <div className="max-w-7xl mx-auto p-2 sm:p-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <img
                    src="/sys-logo.png"
                    className="h-14 w-14 sm:h-20 sm:w-20 object-contain"
                    alt="Logo"
                  />
                </div>
                <div className="">
                  <div className="text-1xl sm:text-3xl font-extrabold tracking-tight text-gray-400 dark:text-white">
                    Subha
                    <span className="text-teal-600"> Yathra</span>
                  </div>
                  <div className="text-xs uppercase tracking-widest text-orange-500">
                    Services
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.submenu ? (
                    <button
                      className={cn(
                        "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                        pathname === item.href
                          ? "text-primary bg-primary/10"
                          : "text-foreground hover:text-primary hover:bg-accent/5",
                      )}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {item.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                        pathname === item.href
                          ? "text-primary bg-primary/10"
                          : "text-foreground hover:text-primary hover:bg-accent/5",
                      )}
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Services Dropdown */}
                  {item.submenu && servicesOpen && (
                    <div
                      className="absolute left-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-2xl py-2 z-50"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="flex items-center px-4 py-3 text-sm hover:bg-accent/10 hover:text-primary transition-colors group"
                        >
                          <span className="mr-3 text-primary">
                            {subItem.icon}
                          </span>
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Search Button */}
              {/* <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                <Search className="h-5 w-5 text-muted-foreground" />
              </button> */}

              {/* User Menu */}
              <div className="hidden lg:block">
                <UserMenu />
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-accent/10 rounded-lg transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.submenu ? (
                    <div className="space-y-1">
                      <div className="px-3 py-2 text-sm font-medium text-foreground">
                        {item.name}
                      </div>
                      <div className="ml-4 space-y-1">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="flex items-center px-3 py-2 text-sm rounded-lg hover:bg-accent/10 hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <span className="mr-2">{subItem.icon}</span>
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-3 py-2 text-sm rounded-lg hover:bg-accent/10 hover:text-primary transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile Auth Buttons */}
              <div className="pt-6 border-t border-border mt-4">
                {user ? (
                  <div className="flex items-center p-3 bg-accent/5 rounded-xl gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary text-white">
                        {user.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col flex-1">
                      <span className="font-bold text-sm">{user.name}</span>
                      <div className="flex gap-3 mt-1">
                        <Link
                          href="/dashboard"
                          className="text-xs text-primary underline"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Dashboard
                        </Link>
                        <Link
                          href="/profile"
                          className="text-xs text-primary underline"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Settings
                        </Link>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => logout()}
                    >
                      <LogOut className="h-5 w-5 text-muted-foreground" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/login"
                      className="block px-4 py-2 border border-primary text-primary rounded-lg text-center font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="block px-4 py-2 bg-primary text-primary-foreground rounded-lg text-center font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

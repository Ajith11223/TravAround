"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"
import { Menu, Tag, HelpCircle, FileText, Info, ChevronDown, Building2, Package } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useState } from "react"

export function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false)

  const services = [
    {
      href: "/domestic-travel",
      label: "Domestic Travel",
      icon: Building2,
      description: "Explore your own country with guided tours",
    },
    {
      href: "/international-travel",
      label: "International Travel",
      icon: Package,
      description: "Discover amazing destinations worldwide",
    },
    {
      href: "/",
      label: "Adventure Tours",
      icon: Package,
      description: "Thrilling adventures and outdoor activities",
    },
  ]

  const links = [
    { href: "#", label: "Home", icon: Tag },
    { href: "#", label: "FAQ", icon: HelpCircle },
    { href: "#", label: "Blog", icon: FileText },
    { href: "About", label: "About", icon: Info },
  ]

  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto max-w-4xl">
  

        <div className="flex h-14 items-center justify-between px-6 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full shadow-lg">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-1.5">
          <span className="font-extrabold tracking-wide bg-gradient-to-r from-green-400 via-emerald-500 to-green-700 bg-clip-text text-transparent animate-fade-in">
  Trav Around
</span>

          </Link>

          {/* Desktop Nav with Services Dropdown */}
          <nav className="hidden items-center gap-6 text-sm text-gray-700 md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                {/* <NavigationMenuItem>
                  <NavigationMenuTrigger
                    className="bg-transparent text-gray-700 hover:text-lime-600 data-[state=open]:text-lime-600
                               hover:bg-transparent focus:bg-transparent
                               data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent
                               data-[active=true]:bg-transparent"
                  >
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[280px] gap-2 p-3 bg-white/95 backdrop-blur-xl border border-gray-200 rounded-lg shadow-lg">
                      {services.map((service) => (
                        <li key={service.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={service.href}
                              className="group relative flex items-start gap-3 rounded-xl p-3 transition-all
                                         hover:bg-gray-50 hover:ring-1 hover:ring-lime-300/60
                                         hover:shadow-[0_0_0_1px_rgba(132,204,22,0.25),0_0_20px_rgba(132,204,22,0.15)]
                                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300/70"
                            >
                              <service.icon className="h-5 w-5 text-lime-600 mt-0.5 shrink-0 group-hover:text-lime-500" />
                              <div>
                                <div className="text-sm font-medium text-gray-900 group-hover:text-lime-600">
                                  {service.label}
                                </div>
                                <p className="text-xs text-gray-600 mt-0.5">{service.description}</p>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem> */}
              </NavigationMenuList>
            </NavigationMenu>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-lime-600 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Button
              asChild
              className="bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                         hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                         transition-all"
            >
              <Link href="#contact">Plan Your Trip</Link>
            </Button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-700 bg-gray-900/80 text-gray-200 hover:bg-gray-800"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-white border-gray-200 p-0 w-64 flex flex-col">
                {/* Brand Header */}
                <div className="flex items-center gap-1.5 px-4 py-4 border-b border-gray-200">
                  <Image src="/icons/skitbit-white.svg" alt="Trav Around logo" width={24} height={24} className="h-6 w-6" />
                  <span className="font-semibold tracking-wide text-gray-900 text-lg">Trav Around</span>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1 mt-2 text-gray-700">
                  <Collapsible open={servicesOpen} onOpenChange={setServicesOpen}>
                    <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 hover:bg-gray-100 hover:text-lime-600 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-5 h-5 text-gray-600">
                          <Building2 className="h-4 w-4" />
                        </span>
                        <span className="text-sm">Services</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-gray-600 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="flex flex-col bg-gray-50 border-l-2 border-lime-300/30 ml-4">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            className="flex items-center gap-3 pl-8 pr-4 py-2.5 hover:bg-gray-100 hover:text-lime-600 transition-colors"
                          >
                            <service.icon className="h-4 w-4 text-lime-600/70" />
                            <span className="text-sm">{service.label}</span>
                          </Link>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 hover:text-lime-600 transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 text-gray-600">
                        <l.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm">{l.label}</span>
                    </Link>
                  ))}
                </nav>

                {/* CTA Button at Bottom */}
                <div className="mt-auto border-t border-gray-200 p-4">
                  <Button
                    asChild
                    className="w-full bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                               hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                               transition-all"
                  >
                    <Link href="https://wa.link/65mf3i">Book Now</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}

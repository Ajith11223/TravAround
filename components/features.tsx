"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FeaturesContent {
  title: string
  subtitle: string
}

const defaultContent: FeaturesContent = {
  title: "What makes us the best travel company for you.",
  subtitle: "Discover our unique approach to travel planning",
}

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.features) {
          setContent(parsed.features)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section id="features" className="container mx-auto px-4 py-16 sm:py-20">
      <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
        {content.title}
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Adaptability Card - Hidden on mobile */}
        <Card className="hidden md:block bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-gray-600">FLEXIBILITY</p>
            <CardTitle className="mt-1 text-xl text-gray-900">Make your travel experience truly personalized</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-gray-200">
                <Image
                  src="https://cdn.pixabay.com/photo/2021/10/14/15/11/cathedral-6709412_1280.jpg"
                  alt="Close-up smartphone camera module on textured leather back"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 240px, 45vw"
                  priority={false}
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-gray-200">
                <Image
                  src="https://cdn.pixabay.com/photo/2021/08/25/19/16/waterfall-6574302_640.jpg"
                  alt="Hand gripping textured phone back — macro detail"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 240px, 45vw"
                  priority={false}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Client Love Card - Always visible */}
        <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
          <CardHeader>
            <p className="text-[11px] tracking-widest text-gray-600">TRAVELER LOVE</p>
            <CardTitle className="mt-1 text-xl text-gray-900">
              Their service didn't just meet expectations, it exceeded them — our travelers felt the difference instantly.
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 flex items-end gap-4">
              <div className="text-5xl font-bold text-lime-600">4.9</div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-lime-600 text-lime-600" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src={"https://media.istockphoto.com/id/1933790728/photo/young-female-tourist-enjoying-the-beautiful-landscape-at-padar-island-in-komodo-national-park.jpg?s=2048x2048&w=is&k=20&c=BYZ_IStEP4m0uZbbypyf25Win-QL1ZhazwHnaOor9eo="}
                width={280}
                height={160}
                alt="Product sketch concepts of backpack on paper"
                className="h-full w-full rounded-xl border border-gray-200 object-cover"
              />
              <Image
                src={"https://cdn.pixabay.com/photo/2020/03/25/12/41/beach-4967176_1280.jpg"}
                width={280}
                height={160}
                alt="Backpacks on stage with Smartpack PRO lighting"
                className="h-full w-full rounded-xl border border-gray-200 object-cover"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

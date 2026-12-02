import type { Metadata } from "next"
import ReservationPortal from "@/components/reservation-portal"

export const metadata: Metadata = {
  title: "ご予約・空室検索 | (公式)ホテルシロー | 千葉県船橋市のビジネスホテル",
  description:
    "ホテルシローのご予約・空室検索ページです。JR船橋駅南口から徒歩7分、無料駐車場、24時間受付。東京ディズニーリゾートへのアクセスも良好です。",
  alternates: {
    canonical: "https://hotel-shiro-official.com/reservation",
  },
  openGraph: {
    title: "ご予約・空室検索 | (公式)ホテルシロー",
    description:
      "ホテルシローのご予約・空室検索ページです。JR船橋駅南口から徒歩7分、無料駐車場、24時間受付。",
    url: "https://hotel-shiro-official.com/reservation",
    type: "website",
    images: ["https://hotel-shiro-official.com/images/hero/funabashi-cityscape.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ご予約・空室検索 | (公式)ホテルシロー",
    description:
      "ホテルシローのご予約・空室検索ページです。JR船橋駅南口から徒歩7分、無料駐車場、24時間受付。",
    images: ["https://hotel-shiro-official.com/images/hero/funabashi-cityscape.jpg"],
  },
}

export default function ReservationPage() {
  return <ReservationPortal />
}

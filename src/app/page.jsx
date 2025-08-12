import Image from "next/image";
import styles from "./page.module.css";
import Link from 'next/link';
import React from "react";
import HomeBanner from "@/components/home_banner";
import Movement from "@/components/movement";
import Euler from "@/components/euler";
import WhyEuler from "@/components/why_euler";
import Choose from "@/components/choose";
import Calculate from "@/components/calculate";
import Built from "@/components/built";
import Battery from "@/components/battery";
import Customer from "@/components/customer";
import Spotlight from "@/components/spotlight";
import BookRide from "@/components/book_ride";


export default function Home() {
  return (<>
      <HomeBanner/>
      <Movement/>
      {/* <Euler /> */}
      <WhyEuler />
      <Choose/>
      <Calculate/>
      <Built/>
      <Battery/>
      <Customer/>
      <Spotlight/>
      <BookRide/>
      </>
  )}; 
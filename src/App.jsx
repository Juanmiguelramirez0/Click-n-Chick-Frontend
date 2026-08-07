import {
  Button,
  Image,
  Rating,
  Text,
} from '@mantine/core'

import { IconArrowRight } from '@tabler/icons-react'

import chickenHero from './assets/chicken-hero.png'
import Header from './components/header'

export default function App() {
  return (
    <main
      className="
        m-0
        min-h-[3350px]
        w-full
        max-w-[1440px]
        overflow-hidden
        border-0
        p-0
      "
    >

      {/* ==========================================
          HEADER
      =========================================== */}

      <Header />


      {/* ==========================================
          HERO
      =========================================== */}

      <section
        className="
          grid
          h-[calc(100vh-82px)]
          min-h-[600px]
          w-full
          grid-cols-1
          items-center
          px-5
          sm:px-8

          lg:grid-cols-[330px_minmax(0,1fr)]
          lg:px-10
          lg:gap-0
        "
      >

        {/* ========================================
            LEFT CONTENT
        ========================================= */}

        <div
          className="
            relative
            z-10
            max-w-[315px]
          "
        >

          {/* TITLE */}

          <h1
            className="
              m-0
              text-[42px]
              font-black
              leading-[1.04]
              tracking-[-1.8px]

              sm:text-[44px]
            "
          >

            <span
              className="
                block
                text-[#ff7900]
              "
            >
              Basta BES
            </span>

            <span
              className="
                block
                text-[#292929]
              "
            >
              da BEST!
            </span>

          </h1>


          {/* ======================================
              DESCRIPTION
          ======================================= */}

          <Text
            className="
              mt-7
              max-w-[285px]
              text-[14px]
              font-medium
              leading-[1.55]
              text-[#6f6b68]
            "
          >
            Freshly prepared and delivered to
            your doorstep. Why settle for less
            when you can have the BES?
          </Text>


          {/* ======================================
              RATING
          ======================================= */}

          <div
            id="reviews"
            className="mt-8"
          >

            <Rating
              value={5}
              readOnly
              size="sm"
              color="#ffad2f"
            />

            <Text
              className="
                mt-1
                text-[9px]
                font-bold
                text-[#4d4d4d]
              "
            >
              4.9 star rating
            </Text>

            <Text
              className="
                text-[8px]
                text-[#a39f9b]
              "
            >
              based on 1151 reviews
            </Text>

          </div>


          {/* ======================================
              EXPLORE BUTTON
          ======================================= */}

          <Button
            component="a"
            href="#menu"
            radius="md"
            rightSection={
              <IconArrowRight
                size={15}
                stroke={2.5}
              />
            }
            className="
              mt-9
              h-[41px]
              w-[111px]
              bg-[#e5c1a2]
              text-[12px]
              font-extrabold
              shadow-[0_4px_8px_rgba(255,139,43,0.20)]
              hover:bg-[#cebfb2]
            "
          >
            Explore
          </Button>

        </div>


        {/* ========================================
            HERO IMAGE
        ========================================= */}

        <div
          className="
            relative
            flex
            h-full
            min-h-[400px]
            items-center
            justify-end

            lg:-ml-8
          "
        >

          <Image
            src={chickenHero}
            alt="Chicken delivering fried chicken"
            w={660}
            h="auto"
            fit="contain"
            className="
              pointer-events-none
              max-w-none
              sm:w-[620px]
              lg:w-[660px]
            "
          />

        </div>

      </section>


      {/* ==========================================
          MENU SECTION
      =========================================== */}

      <section
        id="menu"
        className="
          min-h-[800px]
          w-full
          px-10
          py-20
        "
      >
        {/* Menu content goes here */}
      </section>


      {/* ==========================================
          CONTACT SECTION
      =========================================== */}

      <section
        id="contact"
        className="
          min-h-[600px]
          w-full
          px-10
          py-20
        "
      >
        {/* Contact content goes here */}
      </section>


      {/* ==========================================
          SIGN UP SECTION
      =========================================== */}

      <section
        id="signup"
        className="
          min-h-[600px]
          w-full
          px-10
          py-20
        "
      >
        {/* Sign up content goes here */}
      </section>

    </main>
  )
}
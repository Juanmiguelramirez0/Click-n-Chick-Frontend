import {
  Anchor,
  Button,
  Group,
  Image,
  Text,
} from '@mantine/core'

import logoIcon from '../assets/logo-icon.png'

function Header() {
  return (
    <header
      className="
        relative
        flex
        h-[82px]
        w-full
        items-center
        justify-between
        border-0
        px-5

        sm:px-8

        lg:px-10
      "
    >

      {/* ========================================
          LOGO
      ========================================= */}

      <Anchor
        href="#"
        underline="never"
        className="
          flex
          items-center
        "
      >

        <Group
          gap={4}
          wrap="nowrap"
        >

          <Image
            src={logoIcon}
            alt="Click n Chick"
            w={50}
            h={50}
            fit="contain"
          />

          <Text
            fw={900}
            fz={20}
            lh={1}
            c="#ff8525"
            className="whitespace-nowrap"
          >
            Click n Chick
          </Text>

        </Group>

      </Anchor>


      {/* ========================================
          NAVIGATION
      ========================================= */}

      <nav
        className="
          hidden
          items-center
          gap-8
          sm:flex
        "
      >

        {/* MENU */}

        <Anchor
          href="#menu"
          underline="never"
          className="
            relative
            flex
            items-center
            px-1
            py-2
            text-[14px]
            font-semibold
            text-[#ff7900]

            after:absolute
            after:bottom-[-10px]
            after:left-[-7px]
            after:right-[-7px]
            after:h-[2px]
            after:bg-[#ff7900]
          "
        >
          Menu
        </Anchor>


        {/* REVIEWS */}

        <Anchor
          href="#reviews"
          underline="never"
          className="
            flex
            items-center
            px-1
            py-2
            text-[14px]
            font-semibold
            text-[#292929]
            transition-colors
            hover:text-[#ff7900]
          "
        >
          Reviews
        </Anchor>


        {/* CONTACT */}

        <Anchor
          href="#contact"
          underline="never"
          className="
            flex
            items-center
            px-1
            py-2
            text-[14px]
            font-semibold
            text-[#292929]
            transition-colors
            hover:text-[#ff7900]
          "
        >
          Contact
        </Anchor>

      </nav>


      {/* ========================================
          SIGN UP
      ========================================= */}

      <Button
        component="a"
        href="#signup"
        radius="md"
        className="
          h-[40px]
          w-[110px]
          border-0
          bg-[#ff8b2b]
          text-[12px]
          font-extrabold
          shadow-[0_4px_8px_rgba(255,139,43,0.22)]
          hover:bg-[#f57c17]
        "
      >
        SIGN UP
      </Button>

    </header>
  )
}

export default Header
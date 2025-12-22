'use client'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Gradient } from '@/components/gradient'
import { LogoCloud } from '@/components/logo-cloud'
import { Navbar } from '@/components/navbar'
import { JoinModal } from '@/components/join-modal'
import { ChevronRightIcon } from '@heroicons/react/16/solid'
import { useState } from 'react'

function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <div className="relative">
      <Gradient className="absolute inset-2 bottom-0 rounded-4xl ring-1 ring-black/5 ring-inset" />
      <Container className="relative">
        <Navbar
          banner={
            <button
              onClick={onOpenModal}
              className="flex cursor-pointer items-center gap-1 rounded-full bg-fuchsia-950/35 px-3 py-0.5 text-sm/6 font-medium text-white hover:bg-fuchsia-950/30"
            >
              WEB3UP is open to all students now!
              <ChevronRightIcon className="size-4" />
            </button>
          }
        />
        <div className="flex flex-col gap-8 pt-12 pb-24 sm:pt-24 sm:pb-32 md:pt-12 md:pb-48">
          <h1 className="font-display text-6xl/[1.0] font-medium tracking-tight text-balance text-gray-950 sm:text-8xl/[1.0] md:text-9xl/[1.0]">
            Web3 <br />
            University Students <br />
            Learn, Build, Get Hired
          </h1>
          <p className="max-w-xl text-xl/7 font-medium text-gray-950/75 sm:text-2xl/8">
            Tackle real-world challenges with web3 technology. Access
            mentorship, funding, and job opportunities to grow your career and
            network.
          </p>
          <div className="flex flex-col gap-x-6 gap-y-4 sm:flex-row">
            <Button onClick={onOpenModal}>Get started</Button>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="overflow-hidden">
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <main>
        <Container className="my-10">
          <LogoCloud />
        </Container>
      </main>
      <Footer onOpenModal={() => setIsModalOpen(true)} />
      <JoinModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

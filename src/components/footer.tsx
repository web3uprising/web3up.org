import { PlusGrid, PlusGridItem, PlusGridRow } from '@/components/plus-grid'
import { Button } from './button'
import { Container } from './container'
import { Gradient } from './gradient'
import { Subheading } from './text'

function CallToAction({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <div className="relative pt-20 pb-16 text-center sm:py-24">
      <hgroup>
        <Subheading>Get started</Subheading>
        <p className="mt-6 text-3xl font-medium tracking-tight text-gray-950 sm:text-5xl">
          Ready to dive in?
          <br />
          Join our team of pioneers.
        </p>
      </hgroup>
      <p className="mx-auto mt-6 max-w-xs text-sm/6 text-gray-500">
        Fill out the form so we know of your existence and can reach out to you.
      </p>
      <div className="mt-6">
        <Button className="w-full sm:w-auto" onClick={onOpenModal}>
          Get started
        </Button>
      </div>
    </div>
  )
}

function Copyright() {
  return (
    <div className="text-sm/6 text-gray-950">
      &copy; {new Date().getFullYear()} Web3 Uprising.
    </div>
  )
}

export function Footer({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <footer>
      <Gradient className="relative">
        <div className="absolute inset-2 rounded-4xl bg-white/80" />
        <Container>
          <CallToAction onOpenModal={onOpenModal} />
          <PlusGrid className="pb-16">
            <PlusGridRow className="flex justify-between">
              <div>
                <PlusGridItem className="py-3">
                  <Copyright />
                </PlusGridItem>
              </div>
            </PlusGridRow>
          </PlusGrid>
        </Container>
      </Gradient>
    </footer>
  )
}

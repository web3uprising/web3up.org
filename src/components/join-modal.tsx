'use client'

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import {
  CheckIcon,
  ClipboardDocumentIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { useState } from 'react'
import { Button } from './button'

interface JoinModalProps {
  isOpen: boolean
  onClose: () => void
}

type Language = 'pt' | 'en'

const messageTemplates = {
  pt: `Olá, eu sou o/a [NOME], [estudante do Xº ano/ALUMNI] de [CURSO] na [FACULDADE]. Quero juntar-me à WEB3UP para [O QUE GOSTAVAS DE FAZER OU APRENDER].`,
  en: `Hi, I'm [NAME], a [Xth year student/ALUMNI] in [COURSE] at [UNIVERSITY]. I want to join WEB3UP to [WHAT YOU'D LIKE TO DO OR LEARN].`,
}

export function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [hasCopied, setHasCopied] = useState(false)
  const [language, setLanguage] = useState<Language>('pt')
  const [showCopyReminder, setShowCopyReminder] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageTemplates[language])
      setHasCopied(true)
      setShowCopyReminder(false)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  const handleDisabledButtonClick = () => {
    if (!hasCopied) {
      setShowCopyReminder(true)
    }
  }

  const handleWhatsAppClick = () => {
    window.open(
      'https://chat.whatsapp.com/GWw55Epw6i0AeW6KrnXTua',
      '_blank',
      'noopener,noreferrer',
    )
    onClose()
    setHasCopied(false)
  }

  const handleClose = () => {
    onClose()
    setHasCopied(false)
  }

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="mx-auto w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-medium text-gray-950">
                Join WEB3UP
              </DialogTitle>
              <p className="mt-2 text-sm text-gray-600">
                Copy the message, fill in your details, and join our WhatsApp
                community.
              </p>
            </div>
            <button
              onClick={handleClose}
              className="cursor-pointer text-gray-400 transition-colors hover:text-gray-600"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="mb-3 flex items-center gap-2">
            <button
              onClick={() => {
                setLanguage('pt')
                setHasCopied(false)
              }}
              className={`flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-xs font-medium transition-colors ${
                language === 'pt'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span>🇵🇹</span>
            </button>
            <button
              onClick={() => {
                setLanguage('en')
                setHasCopied(false)
              }}
              className={`flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-xs font-medium transition-colors ${
                language === 'en'
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span>🇬🇧</span>
            </button>
          </div>

          <div className="relative">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 pr-14">
              <p className="font-mono text-sm whitespace-pre-wrap text-gray-800">
                {messageTemplates[language]}
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="absolute top-4 right-4 cursor-pointer rounded-lg border border-gray-200 bg-white p-2 transition-colors hover:bg-gray-50"
              title="Copy to clipboard"
            >
              {hasCopied ? (
                <CheckIcon className="h-5 w-5 text-green-600" />
              ) : (
                <ClipboardDocumentIcon className="h-5 w-5 text-gray-600" />
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {showCopyReminder && (
              <p className="flex items-center justify-center gap-1 text-center text-sm text-red-600">
                Please click the{' '}
                <ClipboardDocumentIcon className="inline h-4 w-4" /> to copy the
                template first.
              </p>
            )}
            {hasCopied ? (
              <Button onClick={handleWhatsAppClick} className="w-full">
                Join WhatsApp Group
              </Button>
            ) : (
              <button
                onClick={handleDisabledButtonClick}
                className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full border border-transparent bg-gray-950 px-4 py-2 text-base font-medium text-white opacity-50 shadow-md"
              >
                Join WhatsApp Group
              </button>
            )}
            <button
              onClick={handleClose}
              className="cursor-pointer text-sm text-gray-600 transition-colors hover:text-gray-800"
            >
              Cancel
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}

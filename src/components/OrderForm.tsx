import { useState, useRef, useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Upload, Check } from 'lucide-react'
import { Section } from './Section'
import { GhostButton } from './GhostButton'
import { siteConfig } from '../config/site'
import type { OrderFormData } from '../types'
import { luxuryTransition, luxuryTransitionSlow } from '../motion/easing'

export function OrderForm() {
  const { form, api } = siteConfig
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const orderFormSchema = useMemo(
    () =>
      z.object({
        modelDescription: z.string().min(10, form.validation.modelMin),
        photo: z.custom<File>(
          (val) => val instanceof File && val.size > 0,
          form.validation.photoRequired,
        ),
        name: z.string().min(2, form.validation.nameMin),
        contactMethod: z.enum(['whatsapp', 'telegram', 'phone'], {
          message: form.validation.contactMethod,
        }),
        contact: z.string().min(3, form.validation.contactMin),
      }),
    [form.validation],
  )

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      modelDescription: '',
      contactMethod: undefined,
      name: '',
      contact: '',
    },
  })

  const photoFile = watch('photo')

  const handleFile = (file: File | null) => {
    if (file) {
      setValue('photo', file, { shouldValidate: true })
    }
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith('image/')) {
      handleFile(file)
    }
  }

  const onSubmit = async (data: OrderFormData) => {
    setSubmitError(null)

    const formData = new FormData()
    formData.append('modelDescription', data.modelDescription)
    formData.append('photo', data.photo)
    formData.append('name', data.name)
    formData.append('contactMethod', data.contactMethod)
    formData.append('contact', data.contact)

    try {
      const response = await fetch(api.ordersUrl, {
        method: 'POST',
        body: formData,
      })

      const result = (await response.json()) as { error?: string }

      if (!response.ok) {
        throw new Error(result.error ?? form.errorSubmit)
      }

      setIsSubmitted(true)
      reset()
    } catch (error) {
      const message = error instanceof Error ? error.message : form.errorSubmit
      setSubmitError(message)
    }
  }

  if (isSubmitted) {
    return (
      <Section id="order" className="flex items-center justify-center overflow-hidden bg-gaia-white text-gaia-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={luxuryTransition}
          className="px-6 text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-gaia-black/20">
            <Check size={24} strokeWidth={1} />
          </div>
          <h2 className="font-serif text-3xl font-medium md:text-4xl">{form.successTitle}</h2>
          <p className="mt-4 font-sans text-sm text-gaia-gray-500">{form.successText}</p>
          <GhostButton
            className="mt-8 !border-gaia-black/80 !text-gaia-black hover:!bg-gaia-black hover:!text-gaia-white"
            onClick={() => setIsSubmitted(false)}
          >
            {form.newOrder}
          </GhostButton>
        </motion.div>
      </Section>
    )
  }

  return (
    <Section id="order" className="overflow-hidden bg-gaia-white text-gaia-black">
      <div className="flex h-full items-center justify-center overflow-hidden px-4 py-14 md:px-10 md:py-16 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={luxuryTransitionSlow}
          className="mx-auto w-full max-w-2xl"
        >
          <p className="mb-1 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-gaia-gray-500">
            {form.label}
          </p>
          <h2 className="font-serif text-2xl font-medium md:text-3xl lg:text-4xl">{form.title}</h2>
          <div className="my-4 h-px w-12 bg-gaia-black/20" />

          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3 md:grid-cols-2 md:gap-4">
            <div className="md:col-span-2">
              <label
                htmlFor="modelDescription"
                className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-gaia-gray-500"
              >
                {form.modelLabel}
              </label>
              <textarea
                id="modelDescription"
                rows={2}
                placeholder={form.modelPlaceholder}
                className="w-full resize-none border border-gaia-gray-300 bg-transparent px-3 py-2.5 font-sans text-base outline-none transition-colors focus:border-gaia-black"
                {...register('modelDescription')}
              />
              {errors.modelDescription && (
                <p className="mt-1 font-sans text-xs text-red-600">{errors.modelDescription.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <span className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-gaia-gray-500">
                {form.photoLabel}
              </span>
              <Controller
                name="photo"
                control={control}
                render={() => (
                  <div
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={onDrop}
                    className={[
                      'flex cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-4 transition-colors',
                      isDragging
                        ? 'border-gaia-black bg-gaia-gray-100'
                        : 'border-gaia-gray-300 hover:border-gaia-black/50',
                    ].join(' ')}
                  >
                    <Upload size={18} strokeWidth={1} className="mb-2 text-gaia-gray-500" />
                    {photoFile ? (
                      <p className="font-sans text-sm text-gaia-black">{photoFile.name}</p>
                    ) : (
                      <>
                        <p className="font-sans text-sm text-gaia-gray-700">{form.photoDropText}</p>
                        <p className="mt-0.5 font-sans text-xs text-gaia-gray-500">{form.photoHint}</p>
                      </>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                    />
                  </div>
                )}
              />
              {errors.photo && (
                <p className="mt-1 font-sans text-xs text-red-600">{errors.photo.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-gaia-gray-500"
              >
                {form.nameLabel}
              </label>
              <input
                id="name"
                type="text"
                placeholder={form.namePlaceholder}
                className="w-full border border-gaia-gray-300 bg-transparent px-3 py-2.5 font-sans text-base outline-none transition-colors focus:border-gaia-black"
                {...register('name')}
              />
              {errors.name && (
                <p className="mt-1 font-sans text-xs text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <span className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-gaia-gray-500">
                {form.contactMethodLabel}
              </span>
              <div className="flex gap-1.5">
                {form.contactMethods.map((method) => (
                  <label
                    key={method.value}
                    className="flex flex-1 cursor-pointer items-center justify-center border border-gaia-gray-300 px-1.5 py-2.5 transition-colors has-[:checked]:border-gaia-black has-[:checked]:bg-gaia-black has-[:checked]:text-gaia-white"
                  >
                    <input
                      type="radio"
                      value={method.value}
                      className="sr-only"
                      {...register('contactMethod')}
                    />
                    <span className="font-sans text-[10px] uppercase tracking-wider md:text-xs">
                      {method.label}
                    </span>
                  </label>
                ))}
              </div>
              {errors.contactMethod && (
                <p className="mt-1 font-sans text-xs text-red-600">{errors.contactMethod.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="contact"
                className="mb-1.5 block font-sans text-[11px] uppercase tracking-[0.15em] text-gaia-gray-500"
              >
                {form.contactLabel}
              </label>
              <input
                id="contact"
                type="text"
                placeholder={form.contactPlaceholder}
                className="w-full border border-gaia-gray-300 bg-transparent px-3 py-2.5 font-sans text-base outline-none transition-colors focus:border-gaia-black"
                {...register('contact')}
              />
              {errors.contact && (
                <p className="mt-1 font-sans text-xs text-red-600">{errors.contact.message}</p>
              )}
            </div>

            {submitError && (
              <div className="md:col-span-2">
                <p className="font-sans text-xs text-red-600">{submitError}</p>
              </div>
            )}

            <div className="md:col-span-2 pt-1">
              <GhostButton
                type="submit"
                disabled={isSubmitting}
                className="w-full !border-gaia-black/80 !text-gaia-black hover:!bg-gaia-black hover:!text-gaia-white md:w-auto"
              >
                {isSubmitting ? form.submitting : form.submit}
              </GhostButton>
            </div>
          </form>
        </motion.div>
      </div>
    </Section>
  )
}

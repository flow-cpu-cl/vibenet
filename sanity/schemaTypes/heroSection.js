import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'e.g., Internet Without The Leash'
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      description: 'e.g., Forget cables...'
    }),
    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      initialValue: 'Gimme Access'
    }),
    defineField({
      name: 'learnMoreText',
      title: 'Learn More Link Text',
      type: 'string',
      initialValue: 'Learn more'
    }),
    defineField({
      name: 'stickerPrice',
      title: 'Sticker Price (e.g., 88 CR)',
      type: 'string'
    }),
    defineField({
      name: 'puckImage',
      title: 'Puck Device Image',
      type: 'image',
      options: {
        hotspot: true
      }
    })
  ]
})

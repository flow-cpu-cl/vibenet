import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'whySection',
  title: 'Why Section',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      initialValue: 'Why the Puck Slaps'
    }),
    defineField({
      name: 'sectionSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'Engineering for the untethered generation.'
    }),
    defineField({
      name: 'whyCards',
      title: 'Why Cards',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string'},
            {name: 'description', type: 'text'},
            {name: 'emoji', type: 'string', title: 'Emoji Icon'}
          ]
        }
      ]
    })
  ]
})

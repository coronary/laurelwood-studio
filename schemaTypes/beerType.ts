import {defineField, defineType} from 'sanity'

export const beerType = defineType({
  name: 'Beer',
  title: 'Beer',
  type: 'document',
  fields: [
    defineField({
      name: 'visibleOnSite',
      description: 'Should this beer be visible on the site?',
      type: 'boolean',
      initialValue: () => false,
    }),
    defineField({
      name: 'isSeasonal',
      description: 'Is this beer a seasonal release?',
      type: 'boolean',
      initialValue: () => false,
      }),
    defineField({
      name: 'publishStartDate',
      description: 'When should this beer be visible on the site? (visible field must be checked)',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
      hidden: ({document}) => !document?.isSeasonal
    }),
    defineField({
      name: 'publishEndDate',
      description: 'When is the last day we should show this beer? LEAVE BLANK FOR NO END DATE.',
      type: 'datetime',
      hidden: ({document}) => !document?.isSeasonal,
      validation: (rule) => rule.min(rule.valueOfField('publishStartDate')).error('End date must be after the start date')
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'image',
    }),
    defineField({
      name: 'ariaText',
      type: 'string',
      validation: (rule) => rule.required(),
    }),

  ],
})

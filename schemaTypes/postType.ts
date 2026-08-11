import {defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'Post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'visibleOnSite',
      description: 'Should this post be visible on the site?',
      type: 'boolean',
      initialValue: () => false,
    }),
    defineField({
      name: 'title',
      type: 'string',
      description: 'Title of the post',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishDate',
      description: 'Publish date of the post',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
      hidden: ({document}) => !document?.isSeasonal,
    }),
    defineField({
      name: 'postImage',
      description: 'Accompanying image',
      type: 'image',
    }),
    defineField({
      name: 'postBody',
      type: 'array',
      description: 'Text of the post',
      of: [{type: 'block'}],
    }),
  ],
})
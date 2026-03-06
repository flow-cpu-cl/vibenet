import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
  token: import.meta.env.VITE_SANITY_API_TOKEN
})

const builder = imageUrlBuilder(client)

export const urlFor = (source) => builder.image(source)

// Fetch functions
export const fetchHeroSection = async () => {
  const query = `*[_type == "heroSection"][0]`
  return await client.fetch(query)
}

export const fetchFeatureSection = async () => {
  const query = `*[_type == "featureSection"][0]`
  return await client.fetch(query)
}

export const fetchPricingSection = async () => {
  const query = `*[_type == "pricingSection"][0]`
  return await client.fetch(query)
}

export const fetchWhySection = async () => {
  const query = `*[_type == "whySection"][0]`
  return await client.fetch(query)
}

export const fetchSpecsSection = async () => {
  const query = `*[_type == "specsSection"][0]`
  return await client.fetch(query)
}

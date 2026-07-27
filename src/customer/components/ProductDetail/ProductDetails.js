import { StarIcon } from '@heroicons/react/20/solid'
import { useState } from 'react'
import { MenKurta } from '../../data/MenFashion/MenKurta'
import { HomeSectionCarousel } from '../HomeCarousels/HomeSection/HomeSectionCarousel'
import { useNavigate } from 'react-router-dom'

const product = {
  name: 'Basic Tee 6-Pack',
  price: '$192',
  href: '#',
  breadcrumbs: [
    { id: 1, name: 'Men', href: '#' },
    { id: 2, name: 'Clothing', href: '#' },
  ],
  images: [
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg',
      alt: 'Two each of gray, white, and black shirts laying flat.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
      alt: 'Model wearing plain black basic tee.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
      alt: 'Model wearing plain gray basic tee.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
      alt: 'Model wearing plain white basic tee.',
    },
  ],
  colors: [
    { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
    { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
    { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
  ],
  sizes: [
    { name: 'S', inStock: true },
    { name: 'M', inStock: true },
    { name: 'L', inStock: true },
  ],
  description:
    'The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.',
  highlights: [
    'Hand cut and sewn locally',
    'Dyed with our proprietary colors',
    'Pre-washed & pre-shrunk',
    'Ultra-soft 100% cotton',
  ],
  details:
    'The 6-Pack includes two black, two white, and two heather gray Basic Tees. Sign up for our subscription service and be the first to get new, exciting colors, like our upcoming "Charcoal Gray" limited release.',
}

const reviews = { href: '#', average: 4, totalCount: 117 }

const ratingBreakdown = [
  { label: 'Excellent', value: 82, color: 'bg-emerald-500' },
  { label: 'Good', value: 63, color: 'bg-lime-500' },
  { label: 'Average', value: 38, color: 'bg-amber-500' },
  { label: 'Bad', value: 18, color: 'bg-orange-500' },
  { label: 'Poor', value: 8, color: 'bg-rose-500' },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function ProductDetails() {
  const [mainImage, setMainImage] = useState(product.images[0].src)
  const [selectedSize, setSelectedSize] = useState(product.sizes[2].name)
  const navigate = useNavigate();
  const handleAddToCart=()=>{
    navigate("/cart");
  }

  return (
    <div className="bg-white">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol role="list" className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            {product.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.id}>
                <div className="flex items-center">
                  <a href={breadcrumb.href} className="mr-2 text-sm font-medium text-gray-900">
                    {breadcrumb.name}
                  </a>
                  <svg
                    fill="currentColor"
                    width={16}
                    height={20}
                    viewBox="0 0 16 20"
                    aria-hidden="true"
                    className="h-5 w-4 text-gray-300"
                  >
                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                  </svg>
                </div>
              </li>
            ))}
            <li className="text-sm">
              <a href={product.href} aria-current="page" className="font-medium text-gray-500 hover:text-gray-600">
                {product.name}
              </a>
            </li>
          </ol>
        </nav>
        <section className="grid grid-cols-2 gap-x-8 gap-y-10">
            {/* Image gallery */}
            <div className="flex flex-col items-center mt-10">
              <div className='overflow-hidden rounded-lg w-[20rem] h-[30rem]'>
                <img alt={product.images[0].alt} src={mainImage}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.images.map((image) => (
                  <img
                    onClick={() => setMainImage(image.src)}
                    key={image.src}
                    alt={image.alt}
                    src={image.src}
                    className="h-20 w-20 cursor-pointer rounded-lg object-cover object-center ring-1 ring-gray-200"
                  />
                ))}
              </div>
            </div>

            {/* Product info */}
            <div className="mx-auto max-w-xl px-4 pt-10 pb-8">
                  <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h1>
                    <p className='text-lg'>Product description</p>
                  </div>

                  {/* Options */}
                  <div className="mt-4 lg:row-span-3 lg:mt-0">
                    <h2 className="sr-only">Product information</h2>
                    <div className='flex gap-x-4'>
                        <p className="text-2xl tracking-tight text-gray-900">{product.price}</p>
                        <p className="text-2xl tracking-tight text-gray-900 line-through">{product.price}</p>
                        <p className="text-2xl tracking-tight text-gray-900">{product.price}</p>
                    </div>
                    
                    {/* Reviews */}
                    <div className="mt-6">
                      <h3 className="sr-only">Reviews</h3>
                      <div className="flex items-center">
                        <div className="flex items-center">
                          {[0, 1, 2, 3, 4].map((rating) => (
                            <StarIcon
                              key={rating}
                              aria-hidden="true"
                              className={classNames(
                                reviews.average > rating ? 'text-gray-900' : 'text-gray-200',
                                'size-5 shrink-0',
                              )}
                            />
                          ))}
                        </div>
                        <p className="sr-only">{reviews.average} out of 5 stars</p>
                        <a href={reviews.href} className="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                          {reviews.totalCount} reviews
                        </a>
                      </div>
                    </div>

                    <form className="mt-10">

                      {/* Sizes */}
                      <div className="mt-10">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium text-gray-900">Size</h3>
                          <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                            Size guide
                          </a>
                        </div>

                        <fieldset aria-label="Choose a size" className="mt-4">
                          <div className="grid grid-cols-4 gap-3">
                            {product.sizes.map((size) => (
                              <label
                                key={size.name}
                                aria-label={size.name}
                                className={classNames(
                                  selectedSize === size.name
                                    ? 'border-black bg-black text-white'
                                    : 'border-gray-300 bg-white text-gray-900',
                                  'group relative flex items-center justify-center rounded-md border p-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-black has-disabled:border-gray-400 has-disabled:bg-gray-200 has-disabled:opacity-25'
                                )}
                              >
                                <input
                                  value={size.name}
                                  checked={selectedSize === size.name}
                                  onChange={() => setSelectedSize(size.name)}
                                  name="size"
                                  type="radio"
                                  disabled={!size.inStock}
                                  className="absolute inset-0 appearance-none focus:outline-none disabled:cursor-not-allowed"
                                />
                                <span className="text-sm font-medium uppercase">
                                  {size.name}
                                </span>
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      </div>

                      <button onClick={()=>{handleAddToCart()}}
                        type="submit"
                        className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden"
                      >
                        Add to bag
                      </button>
                    </form>
                  </div>

                  <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pt-6 lg:pr-8 lg:pb-16">
                    {/* Description and details */}
                    <div>
                      <h3 className="sr-only">Description</h3>

                      <div className="space-y-6">
                        <p className="text-base text-gray-900">{product.description}</p>
                      </div>
                    </div>

                    <div className="mt-10">
                      <h3 className="text-sm font-medium text-gray-900">Highlights</h3>

                      <div className="mt-4">
                        <ul role="list" className="list-disc space-y-2 pl-4 text-sm">
                          {product.highlights.map((highlight) => (
                            <li key={highlight} className="text-gray-400">
                              <span className="text-gray-600">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-10">
                      <h2 className="text-sm font-medium text-gray-900">Details</h2>

                      <div className="mt-4 space-y-6">
                        <p className="text-sm text-gray-600">{product.details}</p>
                      </div>
                    </div>
                  </div>
            </div>
        </section>

       {/* Review and rating */}
        <section className="ml-auto mt-2 mb-12 w-full max-w-[40rem] rounded-2xl border border-gray-200 bg-gray-50 p-6 items-center mr-8">
          <div className="flex flex-col gap-4 sm:flex-row items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Customer Ratings</h2>
              <p className="mt-1 text-sm text-gray-600">Break-down of recent customer feedback</p>
            </div>
            <div className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white">
              {reviews.average}/5 average
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {ratingBreakdown.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-20 text-sm font-medium text-gray-700">{item.label}</div>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                </div>
                <div className="w-10 text-right text-sm font-medium text-gray-600">{item.value}%</div>
              </div>
            ))}
          </div>
        </section>

        <section>
            <HomeSectionCarousel title={"Similar Products"} cardsData={MenKurta}/>
        </section>
      </div>
    </div>
  )
}

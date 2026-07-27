import React from 'react'

const Footer = () => {
  const sections = [
    {
      title: 'Company',
      links: ['About', 'Blog', 'Press', 'Investors'],
    },
    {
      title: 'Solutions',
      links: ['Marketing', 'Analytics', 'Commerce', 'Insights', 'Support'],
    },
    {
      title: 'Documentation',
      links: ['Guides', 'API Status'],
    },
    {
      title: 'Legal',
      links: ['Claim', 'Privacy', 'Terms'],
    },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="pb-5 text-lg font-semibold">{section.title}</h3>
              <div className="space-y-2">
                {section.links.map((link) => (
                  <div key={link}>
                    <button type="button" className="text-sm text-gray-300 transition hover:text-white">
                      {link}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-2 border-t border-gray-700 pt-6 text-sm text-gray-400">
          <div>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</div>
          <div>Made with ❤️</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

export default function SectionHeading({ title, subtitle, centered = false }) {
  return (
    <div className={`mb-8 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600 max-w-2xl">{subtitle}</p>
      )}
    </div>
  )
}

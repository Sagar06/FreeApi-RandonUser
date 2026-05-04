export default function UserCard({ user }) {
  if (!user) return null;

  const { name, email, phone, picture, location, dob } = user;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 max-w-sm mx-auto">
      {/* Profile Image */}
      <div className="flex justify-center pt-6">
        <img
          src={picture.large}
          alt={`${name.first} ${name.last}`}
          className="w-32 h-32 rounded-full border-4 border-purple-400 object-cover"
        />
      </div>

      {/* Profile Info */}
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
          {name.title} {name.first} {name.last}
        </h2>

        {/* Contact Information */}
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-center gap-2">
            <span className="text-gray-600 dark:text-gray-300">📧</span>
            <a
              href={`mailto:${email}`}
              className="text-purple-600 dark:text-purple-400 hover:underline truncate"
            >
              {email}
            </a>
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="text-gray-600 dark:text-gray-300">📱</span>
            <a
              href={`tel:${phone}`}
              className="text-purple-600 dark:text-purple-400 hover:underline"
            >
              {phone}
            </a>
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="text-gray-600 dark:text-gray-300">📍</span>
            <span className="text-gray-700 dark:text-gray-300">
              {location.city}, {location.state} {location.postcode}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="text-gray-600 dark:text-gray-300">🎂</span>
            <span className="text-gray-700 dark:text-gray-300">
              Age: {dob.age} ({new Date(dob.date).toLocaleDateString()})
            </span>
          </div>
        </div>

        {/* Full Address */}
        <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300">
          <p className="font-semibold mb-1">Full Address</p>
          <p>
            {location.street.number} {location.street.name}
          </p>
          <p>
            {location.city}, {location.state} {location.country}{" "}
            {location.postcode}
          </p>
        </div>

        {/* Nationality */}
        <div className="mt-4">
          <span className="inline-block bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-xs font-semibold">
            🌍 {location.country}
          </span>
        </div>
      </div>
    </div>
  );
}

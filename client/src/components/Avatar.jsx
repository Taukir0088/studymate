function Avatar({ user, size = 40, alt = '', className = '' }) {
  const initial = (user?.name || '?').trim().charAt(0).toUpperCase()
  const style = { width: size, height: size, fontSize: size * 0.4 }

  if (user?.avatar) {
    return (
      <img
        src={user.avatar}
        alt={alt}
        className={`rounded-full object-cover shrink-0 ${className}`}
        style={style}
      />
    )
  }
  return (
    <span
      className={`rounded-full shrink-0 inline-flex items-center justify-center bg-gradient-to-br from-primary to-indigo-600 text-white font-bold select-none ${className}`}
      style={style}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}

export default Avatar

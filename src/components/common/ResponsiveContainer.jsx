export function ResponsiveContainer({ children, className = '', as: Component = 'div' }) {
  return <Component className={`container-jnv ${className}`}>{children}</Component>;
}


export default function ShopAuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <div className="py-4 bg-background-b2  h-[140px] flex flex-col justify-center items-center"></div>
      <div className="py-2 w-full">{children}</div>
    </div>
  );
}

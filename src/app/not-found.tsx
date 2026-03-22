import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <h1 className="font-serif text-4xl font-semibold text-bakery-brown mb-2">404</h1>
      <p className="text-bakery-brown-light mb-8">요청하신 페이지를 찾을 수 없습니다.</p>
      <Link href="/" className="btn-primary">
        메인으로 돌아가기
      </Link>
    </div>
  );
}

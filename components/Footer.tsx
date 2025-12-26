export default function Footer() {
  return (
    <footer className="text-center py-6 border-t border-primary/20 mt-10">
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} NextShift Media. All Rights Reserved.
      </p>
    </footer>
  );
}

/// <reference types="vite/client" />

// Kita memberi tahu TypeScript bahwa object 'window' di browser kita
// sekarang memiliki properti baru bernama 'snap' (bawaan dari script Midtrans)
interface Window {
  snap: any;
}
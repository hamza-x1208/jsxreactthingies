import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const kullanici1="Hamza"
const mail="burak@gmail.com"
const urun1="Kulaklık"
const fiyat1=100
const urun2="Klavye"
const fiyat2=200
const urun3="Mouse"
const fiyat3=300
const kdv= 0.20
const stok1=5
const stok2=10
const stok3=0

function Kart(){
  return (
    <>
    <h1>Kullanıcı Sepeti</h1>
    <h2>{kullanici1}</h2>
    <p>{mail}</p>
    <h2>{urun1}</h2>
    <p>Fiyat: {fiyat1}</p>
    <p>KDV: {fiyat1*kdv}</p>
    <p>KDVli Fiyat {fiyat1*kdv+fiyat1}</p>
    <p>Stokda var mı? {stok1>0 ? "Evet" : "Hayır"}</p>
    <h2>{urun2}</h2>
    <p>Fiyat: {fiyat2}</p>
    <p>KDV: {fiyat2*kdv}</p>
    <p>KDVli Fiyat {fiyat2*kdv+fiyat2}</p>
    <p>Stokda var mı? {stok2>0 ? "Evet" : "Hayır"}</p>
    <h2>{urun3}</h2>
    <p>Fiyat: {fiyat3}</p>
    <p>KDV: {fiyat3*kdv}</p>
    <p>KDVli Fiyat {fiyat3*kdv+fiyat3}</p>
    <p>Stokda var mı? {stok3>0 ? "Evet" : "Hayır"}</p>
    </>
  )
}

export default Kart
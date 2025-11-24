import React from 'react'
import './Header.css'
function Header() {
  return (
    <><section className='header'>
    <div className="container">
      <h2>Aviachiptalar muddatli to‘lovga</h2>
      <p>Hozir xarid qiling, keyin to‘lang</p>
      <div className="header-center">
        <div className="header-1">
        <i class="fa-solid fa-plane-departure"></i>
          <select name="" id="">
            <option disabled selected hidden>Qayerdan</option> 
            <option value="Samarqand">Samarqand</option>
            <option value="Jizzax">Jizzax</option>
            <option value="Buxoro">Buxoro</option>
            <option value="Navoiy">Navoiy</option>
          </select>
        </div>

        <div className="header-2">
        <i class="fa-solid fa-arrow-right-arrow-left"></i>
        </div>

        <div className="header-1">
        <i class="fa-solid fa-plane-departure"></i>
          <select name="" id="">
            <option disabled selected hidden>Qayerdan</option> 
            <option value="Samarqand">Samarqand</option>
            <option value="Jizzax">Jizzax</option>
            <option value="Buxoro">Buxoro</option>
            <option value="Navoiy">Navoiy</option>
          </select>
        </div>

        <div className="header-1">
        <i class="fa-solid fa-plane-departure"></i>
          <input type="date" placeholder='Borish vaqti' />
        </div>

        <div className="header-1">
        <i class="fa-solid fa-plane-departure"></i>
          <input type="date" placeholder='Borish vaqti' />
        </div>  

        <div className="header-1">
        <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder='Qidirish' />
        </div> 
      </div>
    </div>
  </section>
      
    </>
  )
}

export default Header

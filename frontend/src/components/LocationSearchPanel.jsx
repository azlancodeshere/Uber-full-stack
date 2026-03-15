import React from 'react'

const LocationSearchPanel= ({ suggestions, setVehiclePanel, setPanelOpen, setPickup, setDestination, activeField }) =>{
 

// sample array for location
/*const locations = [
  "24B, Near RIZQ cafe, Nuh Haryana",
  "22C, Near Dilli Darbar, Nuh Haryana",
  "20B, Near Paryas International School, Nuh Haryana",
  "14B, Near Mehata's cafe, Nuh Haryana"
]*/
    
 
 
 const handleSuggestionClick = (suggestion) => {
        if (activeField === 'pickup') {
            setPickup(suggestion.description)
        } else if (activeField === 'destination') {
            setDestination(suggestion.description)// suggestion.description uiss liye lagya huu kyu kii isse string show hota hai orr agar descriptionm nahi lagte hai too sirf obect banta hai
        }
        // setVehiclePanel(true)
        //setPanelOpen(false)
    }


  return(
    <div> 
    
      {
        suggestions.map(function(elem,index ){// return karna jaruri hai kyu kii oo return kar rah hai akk pura ka pura array orr aa 4 bar banta dhik jayega kyu kii aa 4 bar loop challa hai
         return <div 
         key={index}
         onClick={()=>{
         // props.setVehiclePanel(true)
          //props.setPanelOpen(false)// iss liye kiya kyu ki agr mai sidha location choose karta huu too vechile choose karne kai mouka dega 
          handleSuggestionClick(elem)
         }} className='flex gap-4 border-2  p-3 border-gray-50 active:border-black rounded-xl items-center my-2 justify-start'>
        <h2 className='bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full'><i className="ri-map-pin-line "></i></h2>
        <h4 className='font-medium'>{elem.description}</h4> 
      </div> 
         
        })
      }
    
      
    </div>
  )
}

export default LocationSearchPanel 
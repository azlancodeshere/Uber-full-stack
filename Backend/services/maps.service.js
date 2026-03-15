const axios = require('axios');
const express =require('express')
const captainModel= require ('../models/captain.model')

/*module.exports.getAddressCoordinate = async (address) => {

    const apiKey = process.env.GOOGLE_MAPS_API;

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;

     console.log("API KEY:", apiKey);
    console.log("URL:", url);


    try {

        const response = await axios.get(url);

         console.log("Google Response:", response.data);

        if (response.data.status === "OK") {

            const location = response.data.results[0].geometry.location;

            return {
                lat: location.lat,
                lng: location.lng
            };

        } else {
            throw new Error("Unable to fetch coordinates");
        }

    } catch (error) {
        console.error(error);
        throw error;
    }

};*/



module.exports.getAddressCoordinate = async (address) => {

    try {

        const url =  `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json`;
//`https://nominatim.openstreetmap.org/search?q=${address}&format=json`;

        const response = await axios.get(url,{
            headers:{
                "User-Agent": "uber-clone-app"
            }
        });

        const data = response.data[0];

        if (!data) {
   throw new Error("Location not found");
}

        return {
            lat: data.lat,
            lng: data.lon
        };

    } catch (error) {
        throw new Error("Unable to fetch coordinates");
    }

}




/*module.exports.getDistanceTime = async (origin, destination) => {

    if(!origin || !destination){
        throw new Error('Origin and destination are required');
    }

  const apiKey = process.env.GOOGLE_MAPS_API;

  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin}&destinations=${destination}&key=${apiKey}`;

  try {

    const response = await axios.get(url);

    if (response.data.status === "OK") {
      
        if(response.data.rows[0 ].elements[0].status=== 'ZERO_RESULTS'){
            throw new Error('No routes found')
        }

      return response.data.rows[0].elements[0];
    } else {
      throw new Error("Unable to fetch distance and time");
    }

  } catch (err) {
    console.error(err);
    throw err;
  }
};*/



module.exports.getDistanceTime = async (origin, destination) => {

    if (!origin || !destination) {
        throw new Error("Origin and destination are required");
    }

    try {
           // aa dono line add karne see lang, lat patta chal jata hai uske badd fir request banega  distance or duration kitna lag raha hai
          const originCoordinates = await module.exports.getAddressCoordinate(origin);
        const destinationCoordinates = await module.exports.getAddressCoordinate(destination);




        const url =  `http://router.project-osrm.org/route/v1/driving/${originCoordinates.lng},${originCoordinates.lat};${destinationCoordinates.lng},${destinationCoordinates.lat}?overview=false`;

        const response = await axios.get(url,{
            headers:{
                "User-Agent": "uber-clone-app"
            }
        });

        const route = response.data.routes[0];

        return {
            distance:  { value: route.distance }, // meters
            duration:  { value: route.duration }//route.duration  // seconds
        };

    } catch (err) {
        console.log(err);
        throw new Error("Unable to fetch distance and time");
    }

}
  
/*  location ka sugggestion ane kai liye 
module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input) {
        throw new Error('query is required'); // input is required
    }

    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${apiKey}`;

    try {
        const response = await axios.get(url);
        if (response.data.status === 'OK') {
            return response.data.predictions;
        } else {
            throw new Error('Unable to fetch suggestions');
        }
    } catch (err) {
        console.error(err);
        throw err;
    }
}*/



module.exports.getAutoCompleteSuggestions = async (input) => {

    if (!input) {
        throw new Error("query is required");
    }

    try {

       const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(input)}&format=json&addressdetails=1&limit=5`;

        const response = await axios.get(url,{
            headers:{
                "User-Agent": "uber-clone-app"
            }
        });

        const suggestions = response.data.map((place) => ({
            description: place.display_name,
            lat: place.lat,
            lng: place.lon
        }));

        return suggestions;

    } catch (err) {
        console.error(err);
        throw new Error("Unable to fetch suggestions");
    }

}
 

// aab kya hai pickup location kai nazadik mai jitna captain hoga uske pass notification jayga ride kai liye orr oo har 10 sec mai update hoga 
module.exports.getCaptainsInTheRadius =async(ltd, lng, radius)=>{
    
    //radius in km
    const captains = await captainModel.find({
        location:{
            $geoWithin:{
                $centerSphere:[ [ltd, lng], radius/6371]
            }
        }
    })
    return captains;
}
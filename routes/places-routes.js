const express = require("express")

const HttpError = require("../models/http-error") 

const router = express.Router()

const DUMMY_PLACES = [{
    id: "p1", 
    title:"Empire state building", 
    description: "One of the most famos skyscrapper in the world", 
    location: {
        lat: 40.74, 
        lng: -73.98
    }, 
    adress: "20 W 34th St, New York, NY 10001", 
    creater: "u1"
}]

router.get("/:placeId", (req, res, next) => {
    const  placeId = req.params.placeId
    const place = DUMMY_PLACES.find((p)=> {
        return p.id === placeId
    })

    if(!place) {
      return next(new HttpError(
        "No place for provided place id", 404
      )) 
    }

    res.json(place)
});

router.get("/user/:userId", (req, res, next) => {
    const  userId = req.params.userId
    const userPlaces = DUMMY_PLACES.find((p)=> {
        return p.creater === userId
    })

    if(!userPlaces) {
        const error = new Error();
        error.code = 404
        return next(new HttpError(
        "No place for provided user id", 404
        )) 
    }

    res.json(userPlaces)
});

module.exports = router;
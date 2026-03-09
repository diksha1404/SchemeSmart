let schemes = require("../data/schemes");


/* GET ALL SCHEMES */

exports.getAllSchemes = (req, res) => {

    res.json({
        success: true,
        totalSchemes: schemes.length,
        data: schemes
    });

};



/* RECOMMEND SCHEMES BASED ON USER DETAILS */

exports.recommendSchemes = (req, res) => {

    const user = req.body;

    let matchedSchemes = [];

    schemes.forEach((scheme) => {

        let score = 0;

        const cond = scheme.conditions;

        if (cond.gender && cond.gender === user.gender)
            score += 2;

        if (cond.caste && cond.caste === user.caste)
            score += 2;

        if (cond.occupation && cond.occupation === user.occupation)
            score += 3;

        if (cond.disability && cond.disability === user.disability)
            score += 3;

        if (cond.minAge && user.age >= cond.minAge)
            score += 1;

        if (cond.maxAge && user.age <= cond.maxAge)
            score += 1;

        if (cond.maxIncome && user.income <= cond.maxIncome)
            score += 2;

        if (score > 0) {

            matchedSchemes.push({
                schemeName: scheme.name,
                description: scheme.description,
                score: score
            });

        }

    });

    matchedSchemes.sort((a, b) => b.score - a.score);

    res.json({
        success: true,
        message: "Recommended schemes based on user profile",
        userDetails: user,
        recommendedSchemes: matchedSchemes
    });

};



/* LIFE EVENT BASED RECOMMENDATION */

exports.recommendByLifeEvent = (req, res) => {

    const { lifeEvent, age, gender, caste, occupation, income, disability } = req.body;

    let matchedSchemes = [];

    schemes.forEach((scheme) => {

        let score = 0;

        const cond = scheme.conditions;

        /* match life event */

        if (scheme.lifeEvent && scheme.lifeEvent === lifeEvent)
            score += 5;

        /* condition matching */

        if (cond.gender && cond.gender === gender)
            score += 2;

        if (cond.caste && cond.caste === caste)
            score += 2;

        if (cond.occupation && cond.occupation === occupation)
            score += 3;

        if (cond.disability && cond.disability === disability)
            score += 3;

        if (cond.minAge && age >= cond.minAge)
            score += 1;

        if (cond.maxAge && age <= cond.maxAge)
            score += 1;

        if (cond.maxIncome && income <= cond.maxIncome)
            score += 2;

        if (score > 0) {

            matchedSchemes.push({
                schemeName: scheme.name,
                description: scheme.description,
                lifeEvent: scheme.lifeEvent,
                score: score
            });

        }

    });

    matchedSchemes.sort((a, b) => b.score - a.score);

    res.json({
        success: true,
        message: "Schemes recommended based on life event",
        lifeEvent: lifeEvent,
        recommendedSchemes: matchedSchemes
    });

};



/* ADD NEW SCHEME */

exports.addScheme = (req, res) => {

    const newScheme = req.body;

    newScheme.id = schemes.length + 1;

    schemes.push(newScheme);

    res.json({
        success: true,
        message: "New scheme added successfully",
        scheme: newScheme
    });

};
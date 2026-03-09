const schemes = [

{
id:1,
name:"Post Matric Scholarship for SC Students",
description:"Financial support for SC students pursuing higher education.",
lifeEvent:"education",
conditions:{
caste:"sc",
occupation:"student",
maxIncome:250000
}
},

{
id:2,
name:"Beti Bachao Beti Padhao",
description:"Promotes education and welfare of girl child.",
lifeEvent:"girl_child",
conditions:{
gender:"female"
}
},

{
id:3,
name:"PM Kisan Samman Nidhi",
description:"Income support scheme for farmers.",
lifeEvent:"farmer_support",
conditions:{
occupation:"farmer"
}
},

{
id:4,
name:"Atal Pension Yojana",
description:"Pension scheme for unorganized workers.",
lifeEvent:"retirement",
conditions:{
minAge:18,
maxAge:40
}
},

{
id:5,
name:"Divyang Pension Scheme",
description:"Financial aid for disabled citizens.",
lifeEvent:"disability_support",
conditions:{
disability:true
}
},

{
id:6,
name:"Startup India Seed Fund",
description:"Funding support for startups.",
lifeEvent:"entrepreneurship",
conditions:{
occupation:"entrepreneur",
minAge:18
}
}

];

module.exports = schemes;
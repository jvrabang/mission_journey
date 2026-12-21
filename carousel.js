(() => {
  const site = document.getElementById('mission-letters-preview');
  const landing = site.querySelector('#mission-landing');
  const layers = Array.from(site.querySelectorAll('.cover-slide'));
  const caption = site.querySelector('.photo-caption');
  const toggle = site.querySelector('[data-carousel-toggle]');
  const next = site.querySelector('[data-carousel-next]');
  // The carousel uses mission photographs only. The individual letters retain their original images.
  const photos = [
    ["photos/02-image1.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "View outside roboye'ng (our) classroom. If this doesn't inspire you to give your best in learning the language, I don't know what will!"],
    ["photos/02-image10.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "With my companions, Elder Tio and Elder Hager! Super cool people."],
    ["photos/02-image2.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "First touch of snow at the Provo MTC!"],
    ["photos/02-image3.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "With the district after the session at the Provo Temple."],
    ["photos/02-image4.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "With the other Elders going to the Provo MTC."],
    ["photos/02-image5.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "Touchdown LAX!"],
    ["photos/02-image6.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "At the Salt Lake City Temple. It was freezing that day (3 deg), so we needed to be quick when taking photos outside."],
    ["photos/02-image7.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "At NAIA with President Bautista and Elder Del Mundo before departing for the US."],
    ["photos/02-image8.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "Temple Square with Kendal Couples! Sister Madeline, in the middle, first taught me the Gospel through email 4 years ago before I met the local missionaries. Super nice couple, and I enjoyed my time with them."],
    ["photos/02-image9.jpg", "Mission photo from “Soksabbay dae? | Week 2 at MTC”", "With daiko (companion) after the devotional with Brother and Sister Pope!"],
    ["photos/03-image2.jpg", "Mission photo from “ជំរាបសួរ | Week 3 at the MTC”", "Snowed again yesterday. It certainly uplifted the spirit of the missionaries inside the MTC."],
    ["photos/03-image3.jpg", "Mission photo from “ជំរាបសួរ | Week 3 at the MTC”", "Our district in front of the Provo Temple."],
    ["photos/04-image1.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "St. Patrick's Day last Tuesday. Quick photo before starting our Khmer Language Class. Yes we still have our classes despite the global pandemic. We are in good hands at the MTC."],
    ["photos/04-image2.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "Social Distancing. We used to eat our meals at a long table of 100 people but now, social gathering is limited to 10 people. The MTC has put all precautionary measures in place to avoid any case of COVID-19 from entering the campus. Also, Provo MTC temporarily stopped receiving incoming missionaries starting last week, so guess what, from a thousand missionaries during our first week down to 500 to 300 maybe this week then fewer and fewer in each week because of missionaries going to the mission field. We are guessing around a hundred or fewer of us to stay for the rest of April."],
    ["photos/04-image3.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "Fitness time in the open field this week because we are avoiding any form of large gathering in a closed area. It was freezing outside but this view can already make your day."],
    ["photos/04-image4.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "Utah is where you can have four seasons in a week. This was taken after a sunny Sabbath morning, given that we had snowy weather last Friday."],
    ["photos/04-image5.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "Utah is where you can have four seasons in a week. This was taken after a sunny Sabbath morning, given that we had snowy weather last Friday."],
    ["photos/04-image6.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "We call this the Cold Circle. This is where we eat donuts and cookies as a district while it's 5°C outside. Very cold but since we eat dinner at 4:30, we need to fill our stomachs after class at 9:30 before heading back to the residence."],
    ["photos/04-image7.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "Fitness time in the open field this week because we are avoiding any form of large gathering in a closed area. It was freezing outside but this view can already make your day."],
    ["photos/04-image8.jpg", "Mission photo from “Still សុខសប្បាយ | Week 4 at the MTC”", "Found the best spot in the MTC to have my personal study."],
    ["photos/05-image10.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 04 & 05. With អ្នកគ្រូ Lan and លោកគ្រូ Enloe. Taken after our last language class with them. I miss having regular language class but hope that the continued MTC learning via Zoom will work out fine as well."],
    ["photos/05-image11.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 06. Taken last Sunday the 15th with Brother and Sister Nilson. The district was still សុខសប្បាយ (soksabbay)​ after receiving the news that everyone in the MTC will be sent out before Saturday."],
    ["photos/05-image2.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 07, 08 & 09. At the Utah Ogden Temple with Mission Parents. Taken last Wednesday, the day we just arrived at Utah Ogden Mission."],
    ["photos/05-image4.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 04 & 05. With អ្នកគ្រូ Lan and លោកគ្រូ Enloe. Taken after our last language class with them. I miss having regular language class but hope that the continued MTC learning via Zoom will work out fine as well."],
    ["photos/05-image5.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 07, 08 & 09. At the Utah Ogden Temple with Mission Parents. Taken last Wednesday, the day we just arrived at Utah Ogden Mission."],
    ["photos/05-image6.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 01 & 02. Still had the opportunity to nearly finish this puzzle before leaving the MTC. Unfortunately, one puzzle piece was missing."],
    ["photos/05-image7.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 07, 08 & 09. At the Utah Ogden Temple with Mission Parents. Taken last Wednesday, the day we just arrived at Utah Ogden Mission."],
    ["photos/05-image8.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 01 & 02. Still had the opportunity to nearly finish this puzzle before leaving the MTC. Unfortunately, one puzzle piece was missing."],
    ["photos/05-image9.jpg", "Mission photo from “នេះគឺជាជីវិតពិត (This is real life) | Week 5 Now Serving at Utah Ogden Mission”", "Photo 03. Who would have thought that this would be our last field exercise as a district? We have an amazing district and hope to see all of them again soon."],
    ["photos/06-image1.jpg", "Mission photo from “ចូរយើងខិតខំទៅ (Let Us All​Press On) | Week 6 & 7 at North Logan Area, UOM”", "Logan, Utah has the finest mountains in the area. It just reminds me of home every time we pass by. Hope we can have the opportunity to hike it one PDay before they send us back either to Cambodia or Philippines."],
    ["photos/06-image3.jpg", "Mission photo from “ចូរយើងខិតខំទៅ (Let Us All​Press On) | Week 6 & 7 at North Logan Area, UOM”", "I honestly want to thank my good memory every time my mother or sister prepares our meals (back in the PH), because I can at least replicate their dish but with a little bit of variation. To my family in the PH, please don't worry bec I'm still surviving with this Chicken Adobo. Haha"],
    ["photos/06-image4.jpg", "Mission photo from “ចូរយើងខិតខំទៅ (Let Us All​Press On) | Week 6 & 7 at North Logan Area, UOM”", "Weather here in Utah, specifically here in Cache Valley, is pretty weird because we are almost in the middle of Spring but it still snows in April and/or May."],
    ["photos/06-image5.jpg", "Mission photo from “ចូរយើងខិតខំទៅ (Let Us All​Press On) | Week 6 & 7 at North Logan Area, UOM”", "This was taken at the foot of Mt. Elmer near Logan, Utah. I honestly love the snow but after this experience, I now prefer warm, sunny weather. Haha"],
    ["photos/06-image6.jpg", "Mission photo from “ចូរយើងខិតខំទៅ (Let Us All​Press On) | Week 6 & 7 at North Logan Area, UOM”", "Weather here in Utah, specifically here in Cache Valley, is pretty weird because we are almost in the middle of Spring but it still snows in April and/or May."],
    ["photos/07-image3.jpg", "Mission photo from “តើខ្ញុំបានធ្វើល្អដល់ពិភពលោកឬទេ? | Week 8 & 9 at North Logan Area, UOM”", "We are also allowed to have fun! Haha but only for a few minutes in a day (considered as exercise time). We are still super busy talking to people via Zoom and just sharing a message of hope to them."],
    ["photos/07-image4.jpg", "Mission photo from “តើខ្ញុំបានធ្វើល្អដល់ពិភពលោកឬទេ? | Week 8 & 9 at North Logan Area, UOM”", "These photos were taken a week apart. Still not convinced that we have abnormal weather conditions here in Cache Valley? Haha"],
    ["photos/07-image5.jpg", "Mission photo from “តើខ្ញុំបានធ្វើល្អដល់ពិភពលោកឬទេ? | Week 8 & 9 at North Logan Area, UOM”", "Just me on the USU (Utah State University) campus during our 10-min daily walk! We always wear the mask btw when we go outside just to be safe."],
    ["photos/07-image7.jpg", "Mission photo from “តើខ្ញុំបានធ្វើល្អដល់ពិភពលោកឬទេ? | Week 8 & 9 at North Logan Area, UOM”", "These photos were taken a week apart. Still not convinced that we have abnormal weather conditions here in Cache Valley? Haha"],
    ["photos/08-image1.jpg", "Mission photo from “Better Days Ahead | Week 10 & 11 at North Logan Area, UOM”", "Hyde Park District! This is our first face-to-face District Council this transfer!! Hahaha Isn't that insane? It actually feels weird now to have our DCs not via zoom."],
    ["photos/08-image2.jpg", "Mission photo from “Better Days Ahead | Week 10 & 11 at North Logan Area, UOM”", "\"I am a Child of God\". So our Khmer Language Class ended last 28th of April. I still can barely understand when a native Khmer speaks, but we can at least pray, testify, introduce, and understand basic Khmer. Haha Hopefully, my Khmer will improve soon. I'm also praying that a missionary who served in Cambodia will be reassigned to our Mission so at least we can practice our Khmer while we stay here at Ogden."],
    ["photos/08-image3.jpg", "Mission photo from “Better Days Ahead | Week 10 & 11 at North Logan Area, UOM”", "So Japan is popular for its cherry blossoms. Here in Utah, it's kinda the same but with white blossoms. Haha The trees just shed their white petals and the view is serene especially when you're on the top of the Valley."],
    ["photos/08-image4.jpg", "Mission photo from “Better Days Ahead | Week 10 & 11 at North Logan Area, UOM”", "Two seasons. I'm enjoying the spring season here in Cache Valley- not too cold nor too hot. Haha"],
    ["photos/08-image5.jpg", "Mission photo from “Better Days Ahead | Week 10 & 11 at North Logan Area, UOM”", "So Japan is popular for its cherry blossoms. Here in Utah, it's kinda the same but with white blossoms. Haha The trees just shed their white petals and the view is serene especially when you're on the top of the Valley."],
    ["photos/09-image1.jpg", "Mission photo from “ធ្វើវាឥឡូវនេះ (Do It Now) | Week 12 & 13 at North Logan Area, UOM”", "Zoom Zone Conference. This screen-to-screen experience will be a face-to-face experience soon. I learned a lot from this Zone Conference. One of those things came from our MP. He said, \"You may not be everything you want to be right now, but you are enough because you are a child of God.\""],
    ["photos/09-image2.jpg", "Mission photo from “ធ្វើវាឥឡូវនេះ (Do It Now) | Week 12 & 13 at North Logan Area, UOM”", "Roxanna's Baptism. Roxanna is amazing! She is 9 years old and already has a strong testimony about Jesus Christ and His Restored Gospel."],
    ["photos/10-image1.jpg", "Mission photo from “សេចក្តីពិត | Week 14 & 15 at Brigham City Area, UOM”", "Welcome to Brigham City. I already mentioned to you what I know about Brigham City besides it is claimed to be the gateway to the world's greatest wild bird refuge. I don't know what that means but I'll let you know in my next email once I figured that out. Haha"],
    ["photos/10-image2.jpg", "Mission photo from “សេចក្តីពិត | Week 14 & 15 at Brigham City Area, UOM”", "Hyde Part District Council. This is also my last District Council in my last area, North Logan. Elder Aua in the bottom right will be sent home this week. Elder Walters​ in the top middle was sent home last Thursday. My guess is anytime this end of July, I will also receive my itinerary en route to either Philippines or Cambodia."],
    ["photos/10-image3.jpg", "Mission photo from “សេចក្តីពិត | Week 14 & 15 at Brigham City Area, UOM”", ""],
    ["photos/10-image4.jpg", "Mission photo from “សេចក្តីពិត | Week 14 & 15 at Brigham City Area, UOM”", "Mosiah 2:17. We love service opportunities. If you need help moving boxes or shoveling in your yard, missionaries in your area could help (I guess, if local policies on social gatherings allow)."],
    ["photos/10-image5.jpg", "Mission photo from “សេចក្តីពិត | Week 14 & 15 at Brigham City Area, UOM”", "Cache North Zone MDC. My first Multi-District Council (MDC) in person."],
    ["photos/10-image6.jpg", "Mission photo from “សេចក្តីពិត | Week 14 & 15 at Brigham City Area, UOM”", "Mt. Naomi. It's good to be out in nature once in a while. We went to explore the camping trails of Mt. Naomi last Monday. Mountain ranges in North Logan are really nice."],
    ["photos/11-image2.jpg", "Mission photo from “ផ្ទះ (Home)​ | Week 16 & 17 at Brigham City Area, UOM”", "Wild Birds. These are the migratory birds in the Bear River. There are a lot of them in the lake and I can't even identify one. Some look like ducks and that's all I know."],
    ["photos/11-image3.jpg", "Mission photo from “ផ្ទះ (Home)​ | Week 16 & 17 at Brigham City Area, UOM”", "Bird Watch Tower. Box Elder Elders. In case you forgot what I look like, I attached photos of myself."],
    ["photos/11-image4.jpg", "Mission photo from “ផ្ទះ (Home)​ | Week 16 & 17 at Brigham City Area, UOM”", "Wild Birds. These are the migratory birds in the Bear River. There are a lot of them in the lake and I can't even identify one. Some look like ducks and that's all I know."],
    ["photos/11-image5.jpg", "Mission photo from “ផ្ទះ (Home)​ | Week 16 & 17 at Brigham City Area, UOM”", "Bird Watch Tower. Box Elder Elders. In case you forgot what I look like, I attached photos of myself."],
    ["photos/14-image1.jpg", "Mission photo from “បម្រើ (To Serve) | Month 6 at Brigham City, UOM”", "Khmer Elders Reunited"],
    ["photos/14-image2.jpg", "Mission photo from “បម្រើ (To Serve) | Month 6 at Brigham City, UOM”", "Aurora's Baptism"],
    ["photos/14-image3.jpg", "Mission photo from “បម្រើ (To Serve) | Month 6 at Brigham City, UOM”", "With MTC Daiko Elder Hager during MDC"],
    ["photos/14-image5.jpg", "Mission photo from “បម្រើ (To Serve) | Month 6 at Brigham City, UOM”", "In front of the Brigham City Temple"],
    ["photos/14-image6.jpg", "Mission photo from “បម្រើ (To Serve) | Month 6 at Brigham City, UOM”", "Taking our hourly walks"],
    ["photos/14-image7.jpg", "Mission photo from “បម្រើ (To Serve) | Month 6 at Brigham City, UOM”", "Laying sod"],
    ["photos/15-image1.jpg", "Mission photo from “មក​រក​យើង (Come​ Unto Me) | Month 7 at Brigham City, UOM”", "Reunited with my MTC Daiko"],
    ["photos/15-image2.jpg", "Mission photo from “មក​រក​យើង (Come​ Unto Me) | Month 7 at Brigham City, UOM”", "Elder Wilde and me during the Zone Conference"],
    ["photos/15-image4.jpg", "Mission photo from “មក​រក​យើង (Come​ Unto Me) | Month 7 at Brigham City, UOM”", "Enjoying the Canyon"],
    ["photos/15-image5.jpg", "Mission photo from “មក​រក​យើង (Come​ Unto Me) | Month 7 at Brigham City, UOM”", "Our District Went Hiking"],
    ["photos/16-image1.jpg", "Mission photo from “Let God Prevail | Month 7 and Half at Brigham City, UOM”", "-Pusong Pinoy"],
    ["photos/16-image2.jpg", "Mission photo from “Let God Prevail | Month 7 and Half at Brigham City, UOM”", "-Me and Elder Wilde saying Hi to neighbors"],
    ["photos/16-image4.jpg", "Mission photo from “Let God Prevail | Month 7 and Half at Brigham City, UOM”", "-B for Brigham City"],
    ["photos/16-image5.jpg", "Mission photo from “Let God Prevail | Month 7 and Half at Brigham City, UOM”", "-Beautiful Fall Morning"],
    ["photos/16-image6.jpg", "Mission photo from “Let God Prevail | Month 7 and Half at Brigham City, UOM”", "-Petting a baby cow"],
    ["photos/17-image1.jpg", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Safely arrived at NAIA. Notice my floral tie"],
    ["photos/17-image3.jpg", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Elder Wilde made me some plunket. It was the best!"],
    ["photos/17-image4.jpg", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Yes, avocado ice cream does exist. Unfortunately, ice cream doesn't help me with my jetlag."],
    ["photos/17-image6.jpg", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Best APs, Elder Cayabyab and Rather driving us down to SLC. Elder Tio has a miracle story to tell when we were at SLC, stay tuned for his email!"],
    ["photos/17-image7.jpg", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Spirit-filled testimony meeting. I will surely miss everyone in UOM especially President and Sister Hobbins."],
    ["photos/17-image8.png", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Temple hopping during my last day in Utah. Logan, Brigham and Ogden Temple in a day."],
    ["photos/17-image9.jpg", "Mission photo from “Avocados and Jetlag | Month 8 at QCNM, Quezon City, Philippines”", "Shout out to the best district."],
    ["photos/18-image1.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•View from our apartment. We live in a slum area (not unusual when you live near the nation's major cities)"],
    ["photos/18-image10.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•Baptism during our second day in the area"],
    ["photos/18-image2.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•Sabbath day morning with the \"kabahays\""],
    ["photos/18-image5.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•Krygen is 3 years old and he loves to hang out with the missionaries. They live downstairs with his grandma and parents"],
    ["photos/18-image6.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•Last day in Privato Hotel with other reassigned missionaries"],
    ["photos/18-image7.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•Arriving at PQCNM"],
    ["photos/18-image8.jpg", "Mission photo from “Rainy Days = More Blessings | Month 8.5 at Minuyan San Jose Del Monte Bulacan PQCNM”", "•It's been raining ever since I arrived"],
    ["photos/19-image10.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Feeding pigeons"],
    ["photos/19-image2.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• With Nanay Marife"],
    ["photos/19-image3.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Junlyn is on date right after the bike mishap"],
    ["photos/19-image4.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Saying goodbye to DeAndres Family"],
    ["photos/19-image5.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Pday Hiking"],
    ["photos/19-image6.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Rivers and Rocks"],
    ["photos/19-image8.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Nanay Mimi cooked us Aroz Caldo (Rice Soup) after the storm"],
    ["photos/19-image9.jpg", "Mission photo from “Pigeons and Brake | Month 9 at Minuyan, SJDM Bulacan, PQCNM”", "• Bird's eye view of Minuyan"],
    ["photos/20-image2.jpg", "Mission photo from “Papaya - The Most Desirable Fruit? | Month 9.5 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/20-image6.jpg", "Mission photo from “Papaya - The Most Desirable Fruit? | Month 9.5 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/20-image7.jpg", "Mission photo from “Papaya - The Most Desirable Fruit? | Month 9.5 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/20-image8.jpg", "Mission photo from “Papaya - The Most Desirable Fruit? | Month 9.5 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/20-image9.jpg", "Mission photo from “Papaya - The Most Desirable Fruit? | Month 9.5 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/21-image10.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "123120. Countdown for New Year's Eve and Elder Georfo's Birthday. We had better food this time."],
    ["photos/21-image11.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "010421. Sister Sy, one of the STLs, is going home this Wednesday. We threw a little party during our district activity."],
    ["photos/21-image12.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "122420. Ready for Noche Buena with my kabahays. We ate \"seafood\" fried chicken and \"seafood\" carbonara because apparently Elder Tampis doesn't know the difference between tsp and tbsp when he put in salt while cooking."],
    ["photos/21-image13.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "122520. President and Sister Liston invited us to the Mission Home for Christmas Brunch. We played spike ball and cornhole with President Liston afterwards."],
    ["photos/21-image4.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "122920. Marco's Baptism and Confirmation. He's like a younger brother to me. He is full of energy and enthusiasm."],
    ["photos/21-image6.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "010221. Remember Kraynon? He is the 2-year-old boy from my previous area. He still remembers me probably because I always bribe him with chocolates whenever he does something good or funny."],
    ["photos/21-image8.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "122320. With the Abinadi Elders and Sisters. One of the blessings of being a missionary is the opportunity to get to know a lot of people from different walks of life."],
    ["photos/21-image9.jpg", "Mission photo from “🎊 Happy New Year 🎊 | Month 10 at Camarin, Caloocan City PQCNM”", "122520. President and Sister Liston invited us to the Mission Home for Christmas Brunch. We played spike ball and cornhole with President Liston afterwards."],
    ["photos/22-image1.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/22-image10.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/22-image11.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/22-image12.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/22-image2.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", "Testing Mission Bikes"],
    ["photos/22-image3.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", "Pdays"],
    ["photos/22-image4.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", "Working with our WML"],
    ["photos/22-image6.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", "Closing missionary apartments is no fun"],
    ["photos/22-image7.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", "Tiger. His name is Tiger but he's a dog"],
    ["photos/22-image9.jpg", "Mission photo from “Priorities and Blessings | Month 11 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/23-image10.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", "030721. Brother Jomar has been taught by missionaries for 3 years! He finally accepted our invitation to follow the Savior by getting baptized."],
    ["photos/23-image11.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/23-image13.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", "021521. District Activity of San Jose North District. It's good to be reunited with nature and friends."],
    ["photos/23-image14.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", "030721. Here's a photo of 2 little cats. Be like them- meek and humble. 😄"],
    ["photos/23-image3.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", "020921. Unexpected visit with MP and MPW together with Elder and Sister Choi."],
    ["photos/23-image7.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/23-image8.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", "021821. I've been getting a new companion every transfer since November. He is Elder Camposano from Catarman."],
    ["photos/23-image9.jpg", "Mission photo from “Bicycle and the Atonement of Jesus Christ | Year 1 at Camarin, Caloocan City, PQCNM”", "030321. We met Nanay Vangie at a waiting shed as we went to our next appointment. She is very interested in our message."],
    ["photos/24-image1.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", "032721. Book of Mormon delivery to our Media Referral! She requested a copy of the book because she said she wanted to learn more about Jesus Christ!"],
    ["photos/24-image10.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", "032931. Stocking a 2-week supply of food because we're back to lockdown!"],
    ["photos/24-image11.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", "031520. Service project with other Elders in San Jose Zone."],
    ["photos/24-image2.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", "032621. Last piece of advice: SMILE! Spiritually Minded Is Life Eternal! (2 Nephi 9:39). Find happiness in small and simple things."],
    ["photos/24-image3.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/24-image7.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", "033121. I discovered my culinary skills during this lockdown. So besides teaching, I'm also getting busy in the kitchen during our breaks. 😁"],
    ["photos/24-image9.jpg", "Mission photo from “He is Risen! | Month 13 at Camarin, Caloocan City, PQCNM”", "032721. Brother Joemar finally accepted the restored gospel of Jesus Christ after 3 years of teaching him by many missionaries!"],
    ["photos/25-image10.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "040721. Fresh mangoes make us happy."],
    ["photos/25-image11.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "041621. Birthday cookies from Elder and Sister Cross, our amazing Senior Couples."],
    ["photos/25-image3.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "042221. Teaching our friend, Sister Aki on how faith is likened to a seed. (Alma 32:28)"],
    ["photos/25-image4.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "042321. Last day in the mission home! We prayed as a district at 6:30 every morning and as a mission at 7:46 a.m. every morning in order for us to be filled with charity or the pure love of Christ. I invite you to do the same! 😊😀"],
    ["photos/25-image5.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/25-image6.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "050121. I found a baby polar bear! It's actually a puppy! 🐶 God's creations manifest God's love for us, so appreciate them and take care of them. (Genesis 1:26)"],
    ["photos/25-image7.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "042421. Serving the members of our ward! When ye are in the service of your fellow beings ye are only in the service of your God. (Mosiah 2:17)"],
    ["photos/25-image8.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "041821. I didn't have a companion for a week, so I was in a trio with the APs."],
    ["photos/25-image9.jpg", "Mission photo from “Charity & Love and Cakes & Cookies | Year 1 Month 2 at Camarin, Caloocan City, PQCNM”", "041121. A year older, a year wiser too. Thank you, everyone, for your birthday greetings!"],
    ["photos/26-image1.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "060421. We have been teaching our friend Sister Aki for almost 4 months now. We are preparing her together with Brother Balong to enter the waters of Baptism! Eternal family is one of the blessings of the restoration of the gospel of Jesus Christ."],
    ["photos/26-image10.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "052021. We are teaching these little children how to follow Jesus Christ. \"... learn wisdom in thy youth; yea, learn in thy youth to keep the commandments of God\" Alma 37:35"],
    ["photos/26-image2.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", ""],
    ["photos/26-image4.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "052921. Stranded in the mission office late at night because of the thunderstorm."],
    ["photos/26-image5.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "052821. Mission Tour with Elder Wakolo. One thing I learned from him is the urgency to preach the gospel of Jesus Christ. Time is running out and this is the time to prepare for His Second Coming."],
    ["photos/26-image6.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "052021. Service projects! Simple acts of service not only show our love for our neighbors but are also an expression of our love for the Savior."],
    ["photos/26-image7.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "052821. We participated virtually for the whole duration of the Mission Tour except for the last day, when the whole mission attended in person."],
    ["photos/26-image8.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "060421. Just another beautiful day in the Philippines Quezon City North Mission."],
    ["photos/26-image9.jpg", "Mission photo from “Swift Messengers | Year 1 Month 3 at Camarin, Caloocan City, PQCNM”", "050921. Rainy days are here! Elder Uchtdorf once said that \"How much of life do we miss by waiting to see the rainbow before thanking God for the rain\"."],
    ["photos/27-image10.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "060821. I love our Senior Couple Missionaries, Elder and Sister Cross. In the mission office, we choose to be grateful!"],
    ["photos/27-image11.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/27-image12.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "070221. Welcome to Balagtas, which I call the sinking town. I could have chosen to quit but when faced with trials and tribulations, we can choose to MOVE FORWARD."],
    ["photos/27-image13.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "062521. Malaya is the pet of our EQ President here in Balagtas. She's a dog but looks like a pig. 😄 We can choose to find happiness in small and simple things."],
    ["photos/27-image2.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "062121. With my kabahays, we chose to be happy!"],
    ["photos/27-image3.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "061021. With the Elders of Israel during the last Zone Conference. We choose to learn from each other."],
    ["photos/27-image4.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/27-image6.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "060821. In the Camarin District, we choose to support each other! 😁"],
    ["photos/27-image7.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "061921. We had a successful Gospel Pantry activity where we emphasized that people have a choice to follow the Savior or not."],
    ["photos/27-image8.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "062021. Our friends chose to remember Jesus Christ with us on a Sabbath day morning."],
    ["photos/27-image9.jpg", "Mission photo from “Choices | Year 1 Month 4 at Balagtas, Bulacan, PQCNM”", "062321. Last day in Camarin. We chose to love each other as the Savior commanded us in Matthew 22:36-39"],
    ["photos/28-image10.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/28-image11.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "071521. Not a class picture but a Zone Conference or gathering of missionaries across different areas."],
    ["photos/28-image12.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "071121. If you see gents biking or walking in white polos, neckties, and black name tags or ladies in dresses with bulky bags - that's us!"],
    ["photos/28-image2.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "070921. \"...when ye are in the service of your fellow beings ye are only in the service of your God.\" Mosiah 2:17"],
    ["photos/28-image3.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "072421. We got our COVID Vaccinations."],
    ["photos/28-image4.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "073121. Great faith is required to enter the waters of baptism. Brother Virgilio has that faith. He found the missionaries on social media and started having discussions with us afterwards."],
    ["photos/28-image5.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "070621. Ammon District Council."],
    ["photos/28-image6.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "071521. We're teaching this energetic boy, Ronian (10), who has questions like whether animals have souls, where the Spirit World is, and what Jesus Christ REALLY looks like, etc."],
    ["photos/28-image7.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/28-image8.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "080721. Floods cannot stop the work from progressing."],
    ["photos/28-image9.jpg", "Mission photo from “Comparisons: Thief of Joy | Year 1 Month 5 at Balagtas, Bulacan, PQCNM”", "071821. One of the blessings of preaching the gospel of Jesus Christ is witnessing how it changes the lives of other people like Tatay Orlando who attended church for the first time in many years."],
    ["photos/29-image10.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", "081021. No one is too busy if they want to hear about the Gospel of Jesus Christ."],
    ["photos/29-image11.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", "090421. Each day is a day of DECISION, and our decisions determine our destiny. Hope you enjoy the photo of this sunset!"],
    ["photos/29-image12.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", "081421. Sometimes we just need to sit down and remember how the trials of the past helped us become who we are today."],
    ["photos/29-image13.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", "081021. \"True happiness comes only by making others happy\" ~David O. McKay"],
    ["photos/29-image6.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", "082121. Long queues on vaccination day."],
    ["photos/29-image8.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/29-image9.jpg", "Mission photo from “Remember | Year 1 Month 6 at Balagtas, Bulacan, PQCNM”", "081421. Meeting with our friends who want to learn more about Jesus Christ!"],
    ["photos/30-image3.jpg", "Mission photo from “Simply Beautiful and Beautifully Simple | Year 1 Month 7 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/30-image4.jpg", "Mission photo from “Simply Beautiful and Beautifully Simple | Year 1 Month 7 at Balagtas, Bulacan, PQCNM”", "101121. Lastly, if we view this world and this life with a renewed perspective, we can be happier. But if we view this life through the lens of the Gospel of Jesus Christ, we can be the happiest."],
    ["photos/30-image6.jpg", "Mission photo from “Simply Beautiful and Beautifully Simple | Year 1 Month 7 at Balagtas, Bulacan, PQCNM”", "091621. A few P-days back, we planned on fishing on Brother Virgilio's farm but after hours of fishing we ended up grilling squids and chicken that we bought from the wet market. Lesson learned? We are not fishers of fish and God will always provide."],
    ["photos/30-image7.jpg", "Mission photo from “Simply Beautiful and Beautifully Simple | Year 1 Month 7 at Balagtas, Bulacan, PQCNM”", "092921. We continue visiting our friends who are interested in learning more about the Gospel of Jesus Christ, our message that is \"simply beautiful and beautifully simple\"."],
    ["photos/30-image8.jpg", "Mission photo from “Simply Beautiful and Beautifully Simple | Year 1 Month 7 at Balagtas, Bulacan, PQCNM”", "100221. We're stranded in a heavy downpour of rain as we try to track those families who might benefit from our message."],
    ["photos/30-image9.jpg", "Mission photo from “Simply Beautiful and Beautifully Simple | Year 1 Month 7 at Balagtas, Bulacan, PQCNM”", "101021. Brother Jordan & Sister Senda are two of the millions of Saints around the world who choose to follow Jesus Christ. They invited the missionaries to teach them. THEY INVITED THEMSELVES and found the missionaries on social media. They have been disciples for over 5 months now."],
    ["photos/31-image1.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "101721. Ronian & Roselyne followed the example of Jesus Christ by being baptized! Being part of their gospel conversion is a life-changing opportunity."],
    ["photos/31-image10.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "110721. “Mata” is very skilled in photobombing! Hope this photo gave you at least a little smile."],
    ["photos/31-image11.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "110721. After a beautiful Sabbath day with the Office Elders."],
    ["photos/31-image13.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/31-image2.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", ""],
    ["photos/31-image3.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "102621. Elder Purisima has been my companion for 3 months in Balagtas."],
    ["photos/31-image4.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "101921. As missionaries, we master the art of setting goals and making specific plans."],
    ["photos/31-image5.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "101321. We preach the Gospel of Jesus Christ, rain or shine."],
    ["photos/31-image6.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "101521. Ammon District during the Zone Conference at Plaridel Chapel. Zone Conferences are opportunities for us to become Master Teachers & Master Finders like the Savior did."],
    ["photos/31-image7.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "102321. I try not to break my promises. Before Ronian’s baptism, I promised him 5 packs of his favorite biscuits if he passed his baptism interview, which he surely did. We took this photo as proof of delivery."],
    ["photos/31-image8.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "101721. Remember Tatay Roland from my previous emails? He is set to enter the waters of baptism this week! Please include him in your prayers."],
    ["photos/31-image9.jpg", "Mission photo from “Life is a Test | Year 1 Month 8 at Balagtas, Bulacan, PQCNM”", "102221. Exchanges with our Zone Leaders in Malolos during a bright and sunny day."],
    ["photos/32-image1.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "112421. I’ve only been serving with Elder Repatacodo for a while but I’ve seen how the Gospel of Jesus Christ changes us and how it inspires us to share the love, joy and peace that it brings to our lives."],
    ["photos/32-image10.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "111821. Been “daiko” with Elder Tio during our exchanges in the Camarin area."],
    ["photos/32-image11.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/32-image12.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "111521. Pday with Elder Claudio and Elder Fernando."],
    ["photos/32-image13.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "112721. After our district activity, we said goodbye to Elder Flores who is now in his original assignment in San Pablo Mission. Also, Sister Daza & Sister Zamora headed to Cabanatuan the following days."],
    ["photos/32-image14.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/32-image4.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "111521. Christmas is a few days away! There is a really cool web app that helps us understand more about Christmas! Click this link if you want to try it out -> A Saviour is Born"],
    ["photos/32-image5.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/32-image6.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/32-image8.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "112521. Defying gravity in front of the mission office."],
    ["photos/32-image9.jpg", "Mission photo from “Gethsemane | Year 1 Month 9 at Novaliches, Quezon City, PQCNM”", "111821. Had a wisdom tooth extraction. Ouch!"],
    ["photos/33-image1.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "120921. Our Heavenly Father wants BUKOs! Bukos that will grow and become a buko tree!"],
    ["photos/33-image12.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "122121. We had a Christmas conference and played Christmas Nativity Bingo afterwards."],
    ["photos/33-image13.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "122921. Exchanges with Elder Del Rosario. We help families feel joy in this life amidst our circumstances."],
    ["photos/33-image14.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/33-image15.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "122521. Celebrated Christmas with my fellow missionaries. This is my last Christmas during my missionary service."],
    ["photos/33-image16.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "122621. Our friends joined us in celebrating the birth of Jesus Christ during a Sunday service."],
    ["photos/33-image2.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/33-image3.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "121721. Community service project to LERC. Upon completion, this project will help our brothers and sisters with disabilities find a new purpose in life through livelihood, education and rehabilitation."],
    ["photos/33-image4.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "120921. Driving Elder Camposano before he departed from the mission."],
    ["photos/33-image5.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "010122. During New Year’s Eve."],
    ["photos/33-image6.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "122621. Our friends joined us in celebrating the birth of Jesus Christ during a Sunday service."],
    ["photos/33-image7.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/33-image8.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "121221. Teaching the Pascual Family about the Plan of Salvation which is centered on Jesus Christ and His infinite love for all of us."],
    ["photos/33-image9.jpg", "Mission photo from “Strive for Growth This 2022 | Year 1 Month 10 at Novaliches, Quezon City, PQCNM”", "122021. Elder Gatchalian is my new companion until he finishes his mission this 19th of January."],
    ["photos/34-image11.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "013022. Scenic sunset to remind us that endings can often be beautiful too."],
    ["photos/34-image12.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "010822. I’m grateful for the Pascual Family! They've taught me a lot about what it means to let God prevail in their lives by following the Saviour's example of baptism."],
    ["photos/34-image13.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "011622. Becoming humble means …becometh as a child, submissive, meek, humble, patient, full of love, willing to submit to all things which the Lord seeth fit to inflict upon him, even as a child doth submit to his father.” (Mosiah 3:19)"],
    ["photos/34-image14.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "012922. I'm grateful to witness the baptism and confirmation of Rean Cayl & Geoffrey. Cayl, after his baptism, also expressed his desire to serve a mission. 🥳"],
    ["photos/34-image16.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "011822. Elder Gatchalian completed his 2-year missionary service"],
    ["photos/34-image17.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "011022. Pday buffet with Camarin Elders."],
    ["photos/34-image18.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "011722. Novaliches District Pday activity"],
    ["photos/34-image4.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "011822. Hurrah! Hurrah! Hurrah for Israel!"],
    ["photos/34-image6.jpg", "Mission photo from “Choose Humility | Year 1 Month 11 at Novaliches, Quezon City, PQCNM”", "011022. Pday buffet with Camarin Elders."],
    ["photos/35-image1.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "022222. Reviewing the mission conference schedule with President Liston and Elder Choi. We looked very behaved because we stood beside a General Authority"],
    ["photos/35-image11.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "022422. Mission Tour Pictures with Elder and Sister Choi. Looks like a graduation picture to me with only 5 days left when these pictures were taken"],
    ["photos/35-image14.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "021822. After teaching a family with Elder Tio and Elder Casipagan"],
    ["photos/35-image15.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "“Sometimes in life we become so focused on the finish line that we fail to find joy in the journey.” - Dieter F. Uchtdorf. My last words are ENJOY THE MOMENT!"],
    ["photos/35-image18.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020222. I found the 3 Nephites in Balagtas. Elder Manuzon, Elder Ugay and Elder Purisima after the Zone Conference Sessions in Malolos"],
    ["photos/35-image19.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020122. Me trying to have a vision like Lehi did."],
    ["photos/35-image2.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020522. Ice cream and pizza from the Kesslers after a long tiring day"],
    ["photos/35-image20.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "022022. Sunset view after visiting a few members in the area, and looking for dinner appointments"],
    ["photos/35-image21.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "021122. Exchanges with the Malolos Zone Leaders. I got sunburned after these exchanges haha"],
    ["photos/35-image22.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020422. With awesome missionaries and two Assistants to the President after San Jose Zone Conference"],
    ["photos/35-image23.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "022022. Drop lesson to Sister Eunice. She is happy to be baptized once she turns 18 next year. Yay! #NoEffortIsWasted"],
    ["photos/35-image24.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "022322. With the amazing District Leaders, Elder Rayos and Elder Pagara"],
    ["photos/35-image25.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020322. With our amazing District Leaders Elder Tio and Elder Pengoy after the Central Zone Conference Sessions"],
    ["photos/35-image3.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "022422. Mission Tour Pictures with Elder and Sister Choi. Looks like a graduation picture to me with only 5 days left when these pictures were taken"],
    ["photos/35-image4.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "021022. We love talking to everyone and Elder Pengoy and I met nanay Raymonda as we walked in the busy streets."],
    ["photos/35-image5.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020622. Teaching the Pascual and Movilla Family with President Liston. Their kids loved speaking English with him."],
    ["photos/35-image6.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "021222. Exchanges with San Jose Zone Leaders"],
    ["photos/35-image7.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", ""],
    ["photos/35-image8.jpg", "Mission photo from “Enjoy the Moments | Year 2 at Novaliches, Quezon City, PQCNM”", "020722. Departure activity with the Novaliches District. I’m with two great missionaries and Elder Tio and Elder Ocfemia will never be forgotten."],
    ["photos/36-image10.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020222. I found the 3 Nephites in Balagtas. Elder Manuzon, Elder Ugay and Elder Purisima after the Zone Conference Sessions in Malolos"],
    ["photos/36-image11.jpg", "Mission photo from “Post-mission Update from Brother JV”", ""],
    ["photos/36-image12.jpg", "Mission photo from “Post-mission Update from Brother JV”", "022022. Drop lesson to Sister Eunice. She is happy to be baptized once she turns 18 next year. Yay! #NoEffortIsWasted"],
    ["photos/36-image13.jpg", "Mission photo from “Post-mission Update from Brother JV”", "030222. Wala ng nametag si Brother JV kaya enjoy nyo lang ang mission habang may nametag pa."],
    ["photos/36-image14.jpg", "Mission photo from “Post-mission Update from Brother JV”", "030222. Wala ng nametag si Brother JV kaya enjoy nyo lang ang mission habang may nametag pa."],
    ["photos/36-image15.jpg", "Mission photo from “Post-mission Update from Brother JV”", "022222. Reviewing the mission conference schedule with President Liston and Elder Choi. We looked very behaved because we stood beside a General Authority"],
    ["photos/36-image16.jpg", "Mission photo from “Post-mission Update from Brother JV”", "“Sunsets are proof that endings can often be beautiful too.”"],
    ["photos/36-image19.jpg", "Mission photo from “Post-mission Update from Brother JV”", "031522. At Calle Crisologo."],
    ["photos/36-image20.jpg", "Mission photo from “Post-mission Update from Brother JV”", "030122. May pa-flag flag pa di naman nakapunta sa original assignment. Hahaha"],
    ["photos/36-image21.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020522. Ice cream and pizza from the Kesslers after a long tiring day"],
    ["photos/36-image22.jpg", "Mission photo from “Post-mission Update from Brother JV”", "“Sometimes in life we become so focused on the finish line that we fail to find joy in the journey.” - Dieter F. Uchtdorf. My last words are ENJOY THE MOMENT!"],
    ["photos/36-image24.jpg", "Mission photo from “Post-mission Update from Brother JV”", "030422. I’m back na sa Vigan 1st Ward!"],
    ["photos/36-image25.jpg", "Mission photo from “Post-mission Update from Brother JV”", "022422. Mission Tour Pictures with Elder and Sister Choi. Looks like a graduation picture to me with only 5 days left when these pictures were taken"],
    ["photos/36-image26.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020422. With awesome missionaries and two Assistants to the President after San Jose Zone Conference"],
    ["photos/36-image27.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020722. Departure activity with the Novaliches District. I’m with two great missionaries and Elder Tio and Elder Ocfemia will never be forgotten."],
    ["photos/36-image29.jpg", "Mission photo from “Post-mission Update from Brother JV”", "021022. We love talking to everyone and Elder Pengoy and I met nanay Raymonda as we walked in the busy streets."],
    ["photos/36-image3.jpg", "Mission photo from “Post-mission Update from Brother JV”", "021822. After teaching a family with our District Leaders Elder Tio and Elder Casipagan"],
    ["photos/36-image31.jpg", "Mission photo from “Post-mission Update from Brother JV”", "030422. I’m back na sa Vigan 1st Ward!"],
    ["photos/36-image33.jpg", "Mission photo from “Post-mission Update from Brother JV”", "031322. Cousin’s day out yan? Haha"],
    ["photos/36-image34.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020122. Me trying to have a vision like Lehi did."],
    ["photos/36-image36.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020622. Teaching the Pascual and Movilla Family with President Liston. Their kids loved speaking English with him."],
    ["photos/36-image37.jpg", "Mission photo from “Post-mission Update from Brother JV”", "022422. Mission Tour Pictures with Elder and Sister Choi. Looks like a graduation picture to me with only 5 days left when these pictures were taken"],
    ["photos/36-image38.jpg", "Mission photo from “Post-mission Update from Brother JV”", "022322. With the amazing District Leaders, Elder Rayos and Elder Pagara. They love serving people and serving God! 😊"],
    ["photos/36-image39.jpg", "Mission photo from “Post-mission Update from Brother JV”", "021122. Exchanges with the Malolos Zone Leaders. I got sunburned after these exchanges haha"],
    ["photos/36-image5.jpg", "Mission photo from “Post-mission Update from Brother JV”", "022022. Sunset view after visiting a few members in the area, and looking for a dinner appointment"],
    ["photos/36-image6.jpg", "Mission photo from “Post-mission Update from Brother JV”", "031322. Cousin’s day out yan? Haha"],
    ["photos/36-image7.jpg", "Mission photo from “Post-mission Update from Brother JV”", "032722. FSY Counselors from Vigan Wards. First time ko mag-attend ng FSY"],
    ["photos/36-image8.jpg", "Mission photo from “Post-mission Update from Brother JV”", "020322. With our amazing District Leaders Elder Tio and Elder Pengoy after the Central Zone Conference Sessions"],
    ["photos/36-image9.jpg", "Mission photo from “Post-mission Update from Brother JV”", "021222. Teaching the Igbuhay siblings with Elder Trejeros"]
  ];
  let currentLayer = 0;
  let lastPhoto = -1;
  let remaining = [];
  let interval;
  let loading = false;
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const captionLimit = 100;
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;

  function shortenCaption(text) {
    const characters = segmenter
      ? Array.from(segmenter.segment(text), (part) => part.segment)
      : Array.from(text);
    if (characters.length <= captionLimit) return text;

    const excerpt = characters.slice(0, captionLimit - 1).join('');
    const wordBoundary = excerpt.lastIndexOf(' ');
    return (wordBoundary > 75 ? excerpt.slice(0, wordBoundary) : excerpt).trimEnd() + '…';
  }

  function shuffle() {
    remaining = photos.map((_, index) => index);
    for (let index = remaining.length - 1; index > 0; index--) {
      const target = Math.floor(Math.random() * (index + 1));
      [remaining[index], remaining[target]] = [remaining[target], remaining[index]];
    }
    if (remaining.length > 1 && remaining[remaining.length - 1] === lastPhoto) {
      const end = remaining.length - 1;
      [remaining[end], remaining[0]] = [remaining[0], remaining[end]];
    }
  }

  async function showNext() {
    if (loading) return;
    if (!remaining.length) shuffle();
    const photo = remaining.pop();
    const [source, description, originalCaption] = photos[photo];
    const entering = layers[1 - currentLayer];
    const leaving = layers[currentLayer];
    loading = true;
    try {
      const image = entering.querySelector('img');
      image.src = source;
      await image.decode();
      image.alt = description;
      entering.style.setProperty('--slide-background', `url("${source}")`);
      caption.textContent = shortenCaption(originalCaption || description);
      entering.removeAttribute('aria-hidden');
      entering.classList.add('current');
      leaving.setAttribute('aria-hidden', 'true');
      leaving.classList.remove('current');
      currentLayer = 1 - currentLayer;
      lastPhoto = photo;
    } catch {
      // Keep the current photo visible if the next file cannot be decoded.
    } finally {
      loading = false;
    }
  }

  function updateTimer() {
    window.clearInterval(interval);
    toggle.textContent = paused ? 'Play' : 'Pause';
    if (!paused) {
      interval = window.setInterval(() => {
        if (!landing.hidden && !document.hidden) showNext();
      }, 5000);
    }
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    updateTimer();
  });
  next.addEventListener('click', () => {
    showNext();
    updateTimer();
  });
  showNext();
  updateTimer();
})();

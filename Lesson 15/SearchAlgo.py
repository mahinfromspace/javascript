contents = [
    "Ami tomay valobashi new music video",
    "Tumake chai full new video song",
    "Tumake chai bangla romantic song",
    "New bangla music video 2025",
    "Bangla sad song tumake valobashi",
    "Ami tomay chai official music video",
    "Tumake niye new bangla video song",
    "Bangla love song full video",
    "Bangla romantic music video HD",
    "New bangla song video official",

    "Tumake chai new bangla song",
    "Ami tomay valobashi full song video",
    "Bangla emotional song video",
    "Bangla new romantic video song",
    "Bangla melody song full video",
    "Tumake niye bangla love song",
    "Bangla hit song new video",
    "Bangla popular song full HD",
    "Bangla music video love song",
    "Bangla video song romantic",

    "Hindi love song full video",
    "Hindi romantic song new video",
    "Hindi sad song full HD video",
    "Hindi new music video song",
    "Hindi melody song full video",
    "Hindi popular song new video",
    "Hindi emotional song video",
    "Hindi remix song full HD",
    "Hindi romantic video song",
    "Hindi love song HD video",

    "Arijit Singh new song video",
    "Arijit Singh romantic song",
    "Arijit Singh sad song video",
    "Arijit Singh love song HD",
    "Arijit Singh new music video",
    "Neha Kakkar new song video",
    "Neha Kakkar romantic song",
    "Neha Kakkar love song video",
    "Neha Kakkar new music video",
    "Neha Kakkar sad song HD",

    "Bangla cover song new video",
    "Bangla cover song full HD",
    "Bangla unplugged song video",
    "Bangla acoustic song full",
    "Bangla remake song video",
    "Bangla old song new version",
    "Bangla classic song video",
    "Bangla folk song full video",
    "Bangla modern song HD",
    "Bangla trending song video",

    "Bangla rap song new video",
    "Bangla hip hop song video",
    "Bangla dance song HD",
    "Bangla party song full video",
    "Bangla DJ remix video",
    "Bangla remix song HD",
    "Bangla beats music video",
    "Bangla club song video",
    "Bangla energetic song HD",
    "Bangla viral song video",

    "Jamuna TV latest news",
    "Somoy TV breaking news",
    "Bangla news live today",
    "Bangladesh news update",
    "Today bangla news video",
    "Live news bangla channel",
    "Breaking news Bangladesh",
    "Latest politics news bangla",
    "Bangla news headline video",
    "Bangladesh current news",

    "Bangla movie trailer 2025",
    "New bangla movie teaser",
    "Bangla film official trailer",
    "Bangla cinema new trailer",
    "Upcoming bangla movie video",
    "Bangla short film full video",
    "Bangla natok full episode",
    "Bangla drama serial video",
    "Bangla web series episode",
    "Bangla comedy natok video",

    "Bangla funny video compilation",
    "Bangla viral funny video",
    "Bangla comedy clips HD",
    "Bangla short funny video",
    "Bangla entertainment video",
    "Bangla vlog travel video",
    "Bangla food vlog video",
    "Bangla daily vlog episode",
    "Bangla lifestyle vlog video",
    "Bangla tech review video"
]


user_search = input("Enter your video query: ")
user_search = user_search.split()

for i in range(len(contents)):
    similarity = 0
    elements = contents[i].split()
    for j in range(len(elements)):

        elements[j] = elements[j].lower()
        for k in range(len(user_search)):
            user_search[k] = user_search[k].lower()
            if (user_search[k] == elements[j]):
                similarity += 1
    if (similarity > 1):
        print(contents[i])

// Use the Spotify path after open.spotify.com/ (track/ID or album/ID) for both the embed and the link.
const musicData = {
    // The group controls filtering. The genre field is display text and may differ by language.
    rnb: [
        {
            spotify: "track/3BDhYRwYLQ5qKL34WH6T1D",
            name: "红线",
            singer: "邹沛沛 & Pank",
            genre: localized("流行/R&B", "C-Pop/R&B"),
        },
        {
            spotify: "track/08iekJvfH4UcK23ojGHf1Z",
            name: localized("沦陷 (Sink Into)", "Sink Into"),
            singer: "Juggshots",
            genre: localized("流行/R&B", "C-Pop/R&B"),
        },
        {
            spotify: "track/0nrODNJGv21FkJN7hHAS3e",
            name: "零距离的思念",
            singer: "TINY7",
            genre: localized("流行/R&B", "C-Pop/R&B"),
        },
        {
            spotify: "track/6L5XumBTi2194Iowt0IkCN",
            name: "放大",
            singer: localized("徐子未", "Ziwei Xu"),
            genre: localized("流行/R&B", "C-Pop/R&B"),
        },
        {
            spotify: "track/4sTjUYjIC02RkNa1A8rWjE",
            name: "LAST GOODBYE",
            singer: "sunkis",
            genre: localized("流行/R&B", "pop/R&B"),
        },
        {
            spotify: "track/4D1eaEIisnWCVPMnYuMh7q",
            name: localized("漫步香港1999", "漫步香港 1999"),
            singer: localized("布鲁昔", "Bruce Allen"),
            genre: localized("流行/R&B", "C-Pop/R&B"),
        },
        {
            spotify: "track/1wlOSaaVfC3ArjtbYL7E7y",
            name: "下过的一场雨",
            singer: "廖泽蓝",
            genre: localized("流行/R&B", "C-Pop/R&B"),
        },
    ],
    kpop: [
        {
            spotify: "album/7kFyd5oyJdVX2pIi6P4iHE",
            name: localized("rosie专辑", "rosie"),
            singer: "ROSÉ",
            genre: "K-Pop",
        },
        {
            spotify: "track/3nDV7BC1cRsyNAHejaSUhe",
            name: "What You Want",
            singer: "CORTIS",
            genre: "K-Pop",
        },
        {
            spotify: "track/0VeuH8raoTB2U6wSBHuQTt",
            name: "PEACH GELATO",
            singer: "TWICE",
            genre: "K-Pop",
        },
        {
            spotify: "track/63imfQLvRshjJQSr4JYQQZ",
            name: "MY WAY",
            singer: "KATSEYE",
            genre: "K-Pop",
        },
    ],
    cpop: [
        {
            spotify: "track/3m5oB9mGizgQ2EUryxMktR",
            name: "就要活得不懂艺术",
            singer: localized("汪苏泷", "Silence Wang"),
            genre: localized("流行", "C-Pop"),
        },
        {
            spotify: "track/1tLtR3brp1UgskCM8AbLEX",
            name: "你最近还好吗",
            singer: localized("小鬼", "Lil Ghost"),
            genre: localized("流行/说唱", "C-Pop/rap"),
        },
        {
            spotify: "track/2IyFmMy64j6r68zFSqFVLj",
            name: "小宇",
            singer: localized("蓝心羽 (翻唱)", "Lan Xinyu (cover)"),
            genre: localized("流行", "C-Pop"),
        },
        {
            spotify: "track/2CDoC7jZazRli94pDxMRVI",
            name: "茫",
            singer: localized("李润祺", "Runqi Li"),
            genre: localized("流行", "C-Pop"),
        },
        {
            spotify: "track/6ENf77i5DmXDimXle5Ux3C",
            name: localized("唯一", "Only One"),
            singer: localized("邓紫棋", "G.E.M"),
            genre: localized("流行", "C-Pop"),
        },
        {
            spotify: "track/7BEIRDL2w7CiKjvOqydaiU",
            name: localized("太聪明", "Too Smart"),
            singer: localized("陈绮贞", "Cheer Chen"),
            genre: localized("流行", "C-Pop"),
        },
        {
            spotify: "track/6lv2bw7wJgWE6K6G9NatRg",
            name: "假装快乐",
            singer: "呆呆破",
            genre: localized("流行", "C-Pop"),
        },
        {
            spotify: "track/03xMCZmdtvF2LAK2Fizm9y",
            name: localized("寂寞的季节", "Season of Loneliness"),
            singer: localized("陶喆", "David Tao"),
            genre: localized("流行/民谣", "C-Pop/ballad"),
        },
        {
            spotify: "track/3N3fWmH0kC8EWUSZZibHmA",
            name: "Follow",
            singer: localized("梨冻紧 & 张子豪", "梨冻紧 & Wiz_H"),
            genre: localized("流行/说唱", "C-Pop/rap"),
        },
    ],
    pop: [
        {
            spotify: "track/5JbnupagBhD0AanbkCELdH",
            name: "nowhere, nobody",
            singer: "Ariana Grande",
            genre: "Pop",
        },
        {
            spotify: "track/6F2r4HgpJnvKDmkN6JEN6J",
            name: "As I Am (feat. Khalid)",
            singer: "Justin Bieber",
            genre: "Pop",
        },
        {
            spotify: "track/3iLBFgaQJ94iarMgzrTuWb",
            name: "I Don’t Think That I Like Her",
            singer: "Charlie Puth",
            genre: "Pop",
        },
        {
            spotify: "track/5xwfOxYjYjICPJOdqq93RS",
            name: "Dangerously",
            singer: "Charlie Puth",
            genre: "Pop",
        },
    ],
};

import placeholder from '../assets/placeholder.png'
/*
    For å legge til et nytt team følg strukturen under. 
    {
    teamnavn: "Her skriver du navnet på teamet",
    teaminfo: "Her skriver du litt informasjon om teamet",
    teambilde: placeholder, // Her kan du legge til et bilde om du ønsker det. Behold "placeholder" om du ikke ønsker å legge til et bilde.
    }

    Når du har gjort dette må du legge til en id. Det er viktig at du følger struktren i rekken.
    Det vil si at om rekken med ID'er ser slik ut id: [1, 2, 3, 4, 5, 6, 7] skal den se slik ut id: [1, 2, 3, 4, 5, 6, 7, 8] om du har lagt til et nytt team. 
    Om du legger til 2 nye team og rekken med ID'er ser slik ut id: [1, 2, 3, 4, 5, 6, 7] skal id rekken se slik ut id: [1, 2, 3, 4, 5, 6, 7, 8, 9]. 
*/
export const teamData = {
  values: [
  { key: "1",
    teamnavn: "Team 1",
    teaminfo: "Her er det litt info om teamet",
    teambilde: placeholder,
  },
  {
    key: "2",
    teamnavn: "Team 2",
    teaminfo: "Her er det litt info om teamet",
    teambilde: placeholder,
  },
  {
    key: "3",
    teamnavn: "Team 3",
    teaminfo: "Her er det litt info om teamet",
    teambilde: placeholder,
  },
  {
    key: "4",
    teamnavn: "Team 4",
    teaminfo: "Her er det litt info om teamet",
    teambilde: placeholder,
  },
  {
    key: "5",
    teamnavn: "Team 5",
    teaminfo: "Her er det litt info om teamet",
    teambilde: placeholder,
  },
  {
    key: "6",
    teamnavn: "Team 6",
    teaminfo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In lectus orci, varius quis luctus id, vulputate eget ipsum. Nam convallis a mi at euismod.",
    teambilde: placeholder,
  },
  {
    key: "7",
    teamnavn: "Team 7",
    teaminfo: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In lectus orci, varius quis luctus id, vulputate eget ipsum. Nam convallis a mi at euismod. Donec rhoncus et elit id viverra. Nullam porttitor vehicula lorem, eget tristique justo ultrices in. Donec pretium, tortor vitae malesuada efficitur, augue felis interdum nisi, at accumsan dolor diam in mi. Quisque molestie hendrerit gravida. Ut id tortor malesuada, lacinia neque quis, sagittis erat. ",
    teambilde: placeholder,
  }
],
id: [1, 2, 3, 4, 5, 6, 7]
}
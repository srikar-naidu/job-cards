import JobCard from "./components/JobCard"
import "./App.css"

function App() {

  const jobs = [
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFkkQhwA-14yQus_rij6VonTP5UT7IrorBkg&s",
      company: "Amazon",
      time: "5 days ago",
      title: "Senior UI/UX Designer",
      tags: ["Part-time", "Senior level"],
      salary: "$120/hr",
      location: "San Francisco, CA"
    },
    {
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/500px-Google_%22G%22_logo.svg.png",
      company: "Google",
      time: "30 days ago",
      title: "Graphic Designer",
      tags: ["Full-time", "Flexible schedule"],
      salary: "$150 - 220k",
      location: "Mountain View, CA"
    },
    {
      logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAllBMVEXnTYmyIVr///+vHlfqT4ysAEirAEazIluuAE6xGFbHNG22JV6tAEzgSIPlS4fSPXfCMGm+LGXbRH7UP3mvDlPNOXLKe5Xnx9H68/XTlKjRj6Tu19747/LAWn29UHboydPgtsO6RG7cq7r15+vNg5vx3uTYorO1L2LGb4zjvcnCYoPJd5LOh56/V3vZpbXu2N+4O2m7SHEvvrTrAAASn0lEQVR4nMWdaWOjug6GCYQEAtlJmjRd0j1NOz2Z///nDhCyYL3yhuno071nZogfLEuykGXPb11Wb4/b99vl7v7h8JH0O/3k4/Bwv1vevm8f31bt/7zX5sPfPte7QxqmUZRlcRx3LpL/vyyLovzPDrv151ubg2iL8GX7/TdHy66xsMRZDvr0un1paSRtEL497yItuBpmGO2e25hM54Q3yziNTOCuMKM0Xt64HpBTwtV2H0aZFd1J8rncb53aH4eEn/ue5eSJU9nbf7oblivCzdJWNzFkutw4GpkbwudD2kw5qWThx7OTsTkgfPlOI8d4R4nCbwcupDHh267nevoukvX2//1jws196G71IYnDPw0XZCPCtz8t81WMjeaxAeHLvtc+X8nY2zdYj/aEr7/Ed2R8tY4CbAmfbdxDcBLzf5qlP79KuDkY+IcjUzKdTAaDRSGDwWQyTTqGrNGHncmxIlz29NmSyWI8G3pdKt5wNl9MEn3O3vKXCG8yPQUNksG4RPN4KUiH80GiR5llFjsPc8JdqPfGg5mUrc7pzRaJDmS4a51wE+tbGE2+M+V8oobMYtPVaEh4q7kCCwmmunN4oZwNlJC92xYJV09GIXYwNkUsIOdTBWT0dNcW4WNq6OODoTFhATla9KWMcfrYDuHaQEMrScwn8TyRsuf21m0Q7mUaGiRwRMHADjGHHE5kjNHeOeHqILGhwXTYxQMKZpaEKsbsQzdQ1SR8k2Q/C758RH38p9aECsY400yu6hE+8l4+SGZHTZzh0Ri7jDoj1v7yh0M9e6NFuGVtTHDxCN0F1tN5E0SvO+ftam/rivCHBxx4l/F3E/x3Rk0I2TdXIursqDQI15yKBsmwNj8jPBRLl3FB5FU11PAaakIecCEMvTvGeir+PXNG/OBcUnUIpyRcp3oTWI5kiv+qVWhTe/CIm8ZQiagi5GaQ8eX4LzfVU0+yGlOVoioIfzjAGR40dhnN9TRHnOGRdML3JoSMmwgSzj5yoU1jPS2EiVUVTkNK+MgAyqJNHNo40NP89Q0YRKnrlxG+YRWVb/va09PC/WPEUBbASQhXONbmlqD8RbvR0+4QDymShOESwgMMtvvUSQijaFFPPcZaxx82hHs4hYl6DMN/oKcZv19kCddowxtoALaqp/jtdWRukSOEZlQze8aE4C70lNmE5tLjksUM4R2cQd29HqOnFqm3ujCvrppFJgPHED4BK6Of/+T0tOk+Spqeig8mhN9gCgMDLWPsaaP9PhcvnSX61ifcoEWoY2TOwuhpk/0+F9FcBMc2kBD5ib6T4bQJmPsMXcIdIDReQ1BPg4l1/lQDEHtFQHgDwlHzvCcTn1rmT1VrsJIQ1MMBQjSD5guIGVPfahKxFQX/LdIh/KKEdsl5+JbtgjeUwwhmYNuf0S+ohHADdNTOyuMQ0jx46w7Rms5fFUoL9cgHVEL4AZ5mw8fmpUxfVxeu6KPNAuhklyES/lBfb/11BedPDdc0TkFV8RVwu5GYthEIVzR3aL/t4dKcRg/BBivh8dOVlHBJzUyDLQGOlA3sVr4EZYBwJWRfMsIXGq41CpeZ4E3X2HBK0L+MCayE3puEcE+2FM22PEweV1ctmL3EFSDa9Mf3PCHwFM22A8wmQ8vYsCngfk2rgJ6GG5bwgU5h09QD891U419ycZq4x6F6Gv/lCOkUOvhsNEGjVBqb7hzFZB2UKQIroVaNck1Ip9AuiqwJ4xSlutEdcbt5lGegFjt+wIT/0Sm0r6S4/D62h7L1zX/1xbsvuhKuV+IVITWkDc1MNV7sFNmX152xX+6ZRUONTbxHhC90Cp1k4hmnyCyA7pBPN7EmmP5C+AIIX0k4Y70hFwYNt+dwProj2U6X/Z5AfyF7BYR0Chsm/y6CjQ3gk6QqpOl2as5CSkg2FfY1aWTk0NiIzy/4JIDS0YBJ/CGEZF/obgo5Y3O9zOV8yiiITmIiEm7ItsnRKiwFG5uLqS4q2GR8yUgVIZBJTDcCIcnOODKk1QCgAak8hrKaVGe9kEmMvwRCYmec+MKLsHsMZUVw0Jd/dD4KjQ7DOuGW2BkH4cz1AHAuYt6dqerzg4neL5CFEG1rhPdiPOPqo/QZERqbvnz6ipSozgTCH4j/XBOuxL19MHYLyG6jFIAD/R8gW+He6oqQKqlrQC63KOUDpXMSIWr6fEVIlNSlq6iE/QTPApptTonDqNT0SEiU1K2dwSNQ8E1UPlAU8gqPaloSfopK6mDnSwm7JnyJroW5+gHR1kSfZ0LR3bsLSS94o/mEL6QQ+fo2H4uJRzo6/ZKw1XimpBv09Y+LBh3L7BBR0+xESCr0nClpcX5yPDGgK6r/F57lzxM1Td8qwp82lDSHG80WU8NjzQ34gJqWW6iCUEzQNLWk3fJM6ETz6KsrPo9GFWW6piB06O6PM2cB1ynXXyO+/NfFR6ZHwjdxa2i1rSgnbj6YdqyO2xf+Ya59bpgdg7jBKBaiR0M2w5i0W87beDDt2/USOP7mxNz/ARHTJcX+wqNJNk1fUZ6pH87G1ZF6W7ZSBqbxCyOivyhSbh6t0gtUB+jzOSvJjrPWCO1E6Mg9kU9dh5JQ9Ib1ZXjpgZBjzceLwWSa2Da3YMVV1ossxLAgJIZmMCxllss8RyraWEyT5Ny2wyHYhdDRJBKPmJsaj4bdlxYkLTKJP+kEkHrE3NR4/rq9Nk/64qbO3SPb4GydE+5+r5HOEUYzx28lYmga73LCw29gnTiCzmROvFb5J24mkZiaj5yQOV/oXIpeNYuy3wkuX3BDKJqa0PfuNJuxNKYbzL1TWAYnce6CkGTc0juPOIt26EbXQSecRDcZWtGYpv95j+10BDzTTQczj4TUqDDTTfZL/H4R3XgkVeoOLpmMAV0hcBLdVA0Qh+i9u3eHOVx/smDgjgJXoovskOgusnfv1iVhcJk5+YTASXSRhhZT69mtt3Ti8IOqcdl8qGKrBgInsTkgcYjx0msY0pRo/elgMRt29eCqkaBnuTjyLWTW451HPlnogwWdZDI4tZszHQn6oHidxQQt7KpGdkbPjf94f02x8inLwRZzO7KLQK9f9eIrN6JF78F821bJdFq1JRznv3zq4afx5v56JCwV904VVP4Dg/LpI51XqRb4oSYZnLbXzKbtakRT/JrFBX7wxCqTyaKS8Xg8n8/y9zUaeXoaYiZMJxQDOaPmBu5svcVg4kM8snBUFNc0SHDlqTVqbu1KLyUS9ilh22RnQuNPphqcyUR8b33xdNJvERZf29wCcvJP5rA7GqtaBzqTvifEce0Tdj1lZ0SXkoi2tGXCrrpEyLF8eE8CofNCmms+b8H3X2tJnrwHgdBVWg/wyQsQW5IHMS51X6Rw4pvJCxBbknhP9hbtEHbnv66eFeHOexUIW6iG+nd8OeGrJyb1HdeVNuGDewDDDynZ2hMLMVyXQ3Vn5nznvcP4FPoXMhoNq32VwQe+7Ifk2qTfR835JAdEWJnOZ7It2qmj+1zny3r0SfKlDkv0c/9nVq13ItTuElNUR+ScEsrokeS8HZYlskfsFGKYViwLr7jG9embtxK+WzgLaqwU9DgEi6ijLJ4DjevDlSfWC7X2wZnDUWSkjCiHY1KB6XukFMNNcl3SALiGl1sV+hfts99iQjj+mxN+CYQu3IVePXCQLEZdlP5u0AZc/Mr9lROKHy6aG1OtCQyCwbB0B1CdbQlJydB7TngjLsSmxlRnBQbJ+FylB5Ju1mMQ81DRTU4onh1tvH9SmtB89V1XsYFzCrZqSutpXoqaKCelieff4PoEXPGJVWzoe6klofiy0rLqixxSb9JyTKWhsIjUmZqKhqY4cpETil8Qm3ypVGho0BmDYBPlhu3UlBia25JQLPuyjmpwuyMVn4fPRFlV8YoalBuagpDUm1guRK63qIoPfky0UlOyDMO7Y523uA7tNlDyJSgtUgcBgp01FR/TryrZxajG7v1Je8bVrhig4khNxcdky4qQbIJt3p8sjKnu+OAFRW7mr5moQnmMtCAk/SLMQ9ORxMZonGICGm7xmslyLpbh8dyT+JXU1F8wTagNhgq+tJlXgRFdP5xPdn03OxaEe8ZVj9I7BwqOCRu7ZaKk2e2ZkNS2GampzEvoNtJCamoaH9MTM5vLGVIxNDVZ5hLAYKp9jsKBmhJNiq5OyZKyIf3MN39/iFEnNKSmZhtVEvtVremOhKReX7sAiwdUN7OoPQeoqWH0SDpj3Fx3HBD9he7TJYCGywioqdknFDKStNZTQQxrNBeBREVNT2ohp29k70Q1z5Y1QmJNtWwNa2SCqRmeh2NTk7CG2JlT07ZTbxNSZaqxweABbRIh1KmauGXQ78uvE5JCWrXDZR294o4P7nH0QQb+gp7jXguEtK+ncp0zgGY29IoQqKl2WAPa09wJhDRbo3JHTNGWxRKsBKiptr+gLYbOLT7PhNQlylfBCPI1+ewhppE6+tkGOv/RDSGktkY+icxFeQ0auoKElK6/AEllnxLSYwmSlchcNWFnY05CTbOmv6DvJvoBhOKHRNlC567oaHYgm86EptuhJiH1ASFonMgtAy7pZNQSCDyWpve1/AX9d9ktJLwjDoMp4+McYdOPVij61vl3VLt7K0gI7gzAO2Fcod1vXuJAtU2nVJJGtFedL+uE1OvjFpy4MZmDGg4a1mg4HzDzvTuGEEwiMDY4MeoCMDdg5LnqhUgnvjaFdUK6EukvMFbGTRUO8BeqBwONClcsITCnxIXjYM1VmZHxQgQvPKtfTVonRFcjCINHfM76SgF/odgAoPsffAmh/05PlNb0FMYyDR399ePpjMgTm0BHq1Z7HKEPcglX9hQfG2x2L3VNwP5CtgBQbCVeUiISgquQroJDtAidVobT/YV0IYLQg9xHTu6ZQecRz78PPKHbwnCwv5A8H+zgYnKpFSFEHQiq+BQ6Csc1xXQZ8B4RvXDxDhZ03xMwNtU8IR01u45NLSBwY+8eBotQNDOQEN2wWhoTqKNO+w96MHBjFiKyevWbLVhCcNlMYW2Qjro0o9W4yUJkFjrc4PRetAjhJavBCJWftXB0gc4MXuloyVzt7OWE8I7OBHTJdd1OGY8c7hFRIqx2cYecULOji/NFWAjd7cFkDdrBUTvKEvpbHcTmd8NCQroQQdYUAYb4vlzmLllwRSAR96drSqELka52VNpy+takSeh/KFstuDyYcS10IZLgGwFyl+WyhMql2I6OetAjCu8SFifhRSgh9G/QjblX0pKOwoVYNzUwTURvdlQS+mtpA6lW7OiRkEQWtd0Lrr5KkSdUEcJLc+GPOhYarFxf9QGTKNEXjyEhhI7/JK3xeago+kTIfHXOoKvXIPT7HGKrZ9ppsuZkapg8X0zuHtUmvOP0tI1w7UJIdkUnU8NUkcecGVUTgnu8KkJHXXGxEFUsVz13Y2dxpsKeEN+y3nGZXgNCrUke1bClO+GbHEFB6D9yiG2d2/eQz89XBVdkHf6nIFAR8ohmF4gYEVJTM+NOo4asp9cmZBHb84noOyIzBjWgBiG8qbvdadS+dSdVqageIe0WfWGUHzKwFc0mWXGkMDLahP5Lxrr+VrYYeve1xJ079dA1Cf3VBxuj2twIoyTUuTkpO0gdvSGh7z/wbU7r5yWdEGqcQo3u1YM2IvSXks2Uc0b5GbFCwlf1kA0J/WfZltgxo6qVW9Dbao9bn9DfRLLcTZCwh++MpQuK+K4lzjS8hAWhv/or7Tlcnj93wTdayGcwetCzMeaEvn8rT94E14fQLfHU3dx6a/VArQn9x0yRSC36QFhD6nRzyzJ1oNaE0Pf3yg7nOeR4aN6UtuikqO4alO5MB2xM6G9TdV/eIOiXbdh1S3y73gy1XqETeLwsrmVCf3Wv1aj+2NR7JG+FWrZDYtvniBLuTUyMPaHvf6pW44Uy6EyLZrgj0PnYG87GA4PLr7IYf3ppg9D3X3sGLaSrvtHHVseFTCbTpG/YmCzufdsN1ZLQf3uwu1PB9t6a9EGeb3JP6Ps3SZu3KtQl+rBS0IaEeaSa/Q5jFOtHoW4Ji9qb9hmjjP/q0j5hcUqjXcYobsbXnDDX1Q+NEMBO4vSjiX66Isxtzp+wjVuxst4fsc7QRlwQ+v7LdyTdPJpLHEW3tv6hLm4Ic/m8D9mMnDle7948AGXEGaHv3/089RxAxln49GwRf3LikDCXu+eHXtRkTWZR7+FZKw2qLW4Jc1l9LuPUalHGURovPx3O3lGcExby8ryLw8hAY+MsCuOvZzemRZBWCAu5u1nvszBSceZsUZjt1zduVfNKWiMsZbXZ3u4OUZhGOWou8VGK/5n/lzSMDrvb7ca5YtakXcJKVi+bm+3z+/r79XX5tXx9/V6/P29vNi/tolXyPwAvUT97+Op9AAAAAElFTkSuQmCC",
      company: "Dribbble",
      time: "18 days ago",
      title: "Senior Motion Designer",
      tags: ["Contract", "Remote"],
      salary: "$85/hr",
      location: "San Francisco, CA"
    },
    {
      logo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
      company: "Meta",
      time: "3 months ago",
      title: "UX Designer",
      tags: ["Full-time", "In office"],
      salary: "$200 - 250k",
      location: "New York, NY"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU-0sgMITwNqzwWbNZfDxjhGmmje755YgLHQ&s",
      company: "Airbnb",
      time: "1 day ago",
      title: "Junior UX/UI Designer",
      tags: ["Contract", "Remote"],
      salary: "$100/hr",
      location: "San Francisco, CA"
    },
    {
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrdEdZutLGhFalA274yXkte5G2gFp2ShGrOw&s",
      company: "Apple",
      time: "6 days ago",
      title: "Graphic Designer",
      tags: ["Full-time", "Flexible schedule"],
      salary: "$85 - 120k",
      location: "Cupertino, CA"
    }
  ]

  return (
    <div className="container">
      {jobs.map((job, index) => (
        <JobCard key={index} job={job}/>
      ))}
    </div>
  )
}

export default App

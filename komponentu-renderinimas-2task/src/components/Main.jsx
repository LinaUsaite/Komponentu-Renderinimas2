// import avatar from "../assets/Homer.png"

export default function Main(props){


    const {data, isAdmin, fnTest} = props;

    fnTest();

    return(
        <main className="flex-1 p-10">
            <p className="mb-6 text-gray-600">{data.title}</p>
            <ul>
                {data.skills.map((skill, index) => {
                  return(
                    <li className="bg-amber-300 p-3 m-1" key={index}>
                        {skill}
                    </li>
                  )
                })};
                </ul>
            
            <div className="w-45 h-45 rounded-full overflow-hidden">
            <img src={data.avatar}
             alt="avatar"
             className="w-full h-full rounded-full object-cover object-[50%_25%]" />
             </div>
             <p className="mt-4 ml-5 text-xl text-gray-700">{data.name}</p>
             <p>Is Admin? {isAdmin.toString()}</p>

        </main>
    )
}
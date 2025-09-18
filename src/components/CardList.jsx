export default function CardList({noref, status, rupiah, title, date}) {
    const getStatusColor = (status) => {
        switch (status) {
            case "success":
                return "bg-blue-500";
            case "failed":
                return "bg-red-500";
            case "cancel":
                return "bg-orange-500";
            case "pending":
                return "bg-violet-500";
            case "revearsal":
                return "bg-green-500";
            case "onprogress":
                return "bg-stone-500";
            default:
                return "bg-gray-500"; 
        }
    };
    return (
        <div className="w-full bg-white rounded-lg p-4 mb-2 shadow-sm">
            <div className="w-full flex justify-between">
                <p className="text-gray-600 font-semibold text-sm">No. Ref: {noref}</p>
                <p className={`text-white p-1 px-2 rounded-lg text-[10px] font-semibold uppercase ${getStatusColor(status)}`}>{status}</p>
            </div>
            <p className="text-semibold text-left text-blue-500 mb-1 text-sm font-semibold">Rp. {rupiah}</p>
            <div className="flex w-full align-items-center justify-between">
                <p className="text-gray-400 text-xs uppercase">{title}</p>
                <p className="text-gray-400 text-xs">{date}</p>
            </div>
        </div>
    );
};
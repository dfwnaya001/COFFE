import type{JSX} from "react";

interface SectionHeaderProps {
    title: string;
    description: string;
    className?: string;
}



const SectionHeader = ({
    title,
    description,
    className = "",
}: SectionHeaderProps): JSX.Element => {
    return (<div className={className}>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-gray-600">{description}</p>
    </div>)
}

export default SectionHeader;
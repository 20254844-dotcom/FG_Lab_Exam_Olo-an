type ActivityProps = {
    activities: string [];
}

function ActivityList ({activities}: ActivityProps) {
    <>
    <ul>
        {activities.map((activity, index) => (
        <li key={index}>{activity}</li>
        ))}
    </ul>
    </>;
}

export default ActivityList
import { type Stage, type JobApplication, STAGES }  from "../types";
interface ApplicationListProps {
  applications: JobApplication[];
  onRemove: (id: string) => void;
  onChangeStage: (id: string, stage: Stage) => void;
}

export function ApplicationList({ applications, onRemove, onChangeStage }:ApplicationListProps) {

    if (applications.length === 0) {
        return <div>No applications yet</div>;
    }
    return (
        <ul>
            {applications.map((item) => (
                <li key={item.id}>
                    <div>{`${item.company}: ${item.position}`}</div>
                    <div>{new Date(item.appliedAt).toLocaleDateString('pl-PL')}</div>
                    <div>{item.salary ? item.salary : ''}</div>
                    <div>{item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer">{item.link }</a>: ''}</div>
                    <div><select value={item.stage} onChange={(e) => onChangeStage(item.id, e.target.value as Stage)}>
                        {STAGES.map((stage) => (<option key={stage} value={stage}>{stage}</option>))}
                    </select></div>
                    <div><button type="button" onClick={() => onRemove(item.id)}>remove</button></div>
                </li>
            ))}
        </ul>
    )
}
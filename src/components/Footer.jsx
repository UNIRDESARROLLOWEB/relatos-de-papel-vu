import { TEAM_MEMBERS } from "../data/teamMembers";

export default function Footer() {
    return (
        <footer className="footer">
            <h4>Relatos de Papel — Equipo de Desarrollo (UNIR)</h4>
            <ul className="team-list">
                {TEAM_MEMBERS.map((member) => (
                    <li key={member.id}>
                        <strong>{member.name}</strong> — {member.role}
                    </li>
                ))}
            </ul>
        </footer>
    );
}
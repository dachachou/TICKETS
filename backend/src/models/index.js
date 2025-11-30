

import { User } from "./User.js";
import { Ticket } from "./Ticket.js";

User.hasMany(Ticket, { foreignKey: "creado_por" });
Ticket.belongsTo(User, { as: "creador", foreignKey: "creado_por" });

User.hasMany(Ticket, { foreignKey: "asignado_a" });
Ticket.belongsTo(User, { as: "tecnicoAsignado", foreignKey: "asignado_a" });

export { User, Ticket };

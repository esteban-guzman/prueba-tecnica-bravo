"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const application_typeorm_entity_1 = require("./infrastructure/persistence/typeorm/entities/application.typeorm-entity");
const status_history_typeorm_entity_1 = require("./infrastructure/persistence/typeorm/entities/status-history.typeorm-entity");
const application_typeorm_repository_1 = require("./infrastructure/persistence/typeorm/repositories/application.typeorm-repository");
const applications_service_1 = require("./application/services/applications.service");
const applications_controller_1 = require("./infrastructure/controllers/applications.controller");
const application_events_listener_1 = require("./infrastructure/listeners/application-events.listener");
const application_repository_interface_1 = require("./domain/repositories/application.repository.interface");
const cache_module_1 = require("../cache/cache.module");
const events_module_1 = require("../events/events.module");
const auth_module_1 = require("../auth/auth.module");
let ApplicationsModule = class ApplicationsModule {
};
exports.ApplicationsModule = ApplicationsModule;
exports.ApplicationsModule = ApplicationsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                application_typeorm_entity_1.ApplicationTypeOrmEntity,
                status_history_typeorm_entity_1.StatusHistoryTypeOrmEntity,
            ]),
            cache_module_1.CacheModule,
            (0, common_1.forwardRef)(() => events_module_1.EventsModule),
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule),
        ],
        controllers: [applications_controller_1.ApplicationsController],
        providers: [
            applications_service_1.ApplicationsService,
            application_events_listener_1.ApplicationEventsListener,
            {
                provide: application_repository_interface_1.APPLICATION_REPOSITORY,
                useClass: application_typeorm_repository_1.ApplicationTypeOrmRepository,
            },
        ],
        exports: [applications_service_1.ApplicationsService, application_repository_interface_1.APPLICATION_REPOSITORY],
    })
], ApplicationsModule);
//# sourceMappingURL=applications.module.js.map
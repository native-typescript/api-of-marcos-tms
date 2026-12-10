import {acceptExpense} from "./AcceptExpense/module.ts";
import {acceptExpenseWithValidation} from "./AcceptExpenseWithValidation/module.ts";
import {acceptTransport} from "./AcceptTransport/module.ts";
import {addEditingEntryLock} from "./AddEditingEntryLock/module.ts";
import {additionalPlaces} from "./AdditionalPlaces/module.ts";
import {applicationState} from "./ApplicationState/module.ts";
import {attachment} from "./Attachment/module.ts";
import {attachmentFile} from "./AttachmentFile/module.ts";
import {audits} from "./Audits/module.ts";
import {bankAccounts} from "./BankAccounts/module.ts";
import {bankAccountsWithCurrency} from "./BankAccountsWithCurrency/module.ts";
import {businessTrip} from "./BusinessTrip/module.ts";
import {cancelPlanning} from "./CancelPlanning/module.ts";
import {changelog} from "./Changelog/module.ts";
import {contractorAddress} from "./ContractorAddress/module.ts";
import {contractorLicense} from "./ContractorLicense/module.ts";
import {contractors} from "./Contractors/module.ts";
import {contractorView} from "./ContractorView/module.ts";
import {currencies} from "./Currencies/module.ts";
import {customerPerson} from "./CustomerPerson/module.ts";
import {debtRepayAsync} from "./DebtRepayAsync/module.ts";
import {discountDefermentForContractorAndTransport} from "./DiscountDefermentForContractorAndTransport/module.ts";
import {documentKind} from "./DocumentKind/module.ts";
import {driverTelematics} from "./DriverTelematics/module.ts";
import {editingEntryInfo} from "./EditingEntryInfo/module.ts";
import {environmentalProtection} from "./EnvironmentalProtection/module.ts";
import {expense} from "./Expense/module.ts";
import {expenseCourseData} from "./ExpenseCourseData/module.ts";
import {expenseDocumentViewModel} from "./ExpenseDocumentViewModel/module.ts";
import {expenseGenerateNumber} from "./ExpenseGenerateNumber/module.ts";
import {expenseHeaderWithDefaultValue} from "./ExpenseHeaderWithDefaultValue/module.ts";
import {expenseNew} from "./ExpenseNew/module.ts";
import {expensePosition} from "./ExpensePosition/module.ts";
import {expensePositionNew} from "./ExpensePositionNew/module.ts";
import {fileExtensions} from "./FileExtensions/module.ts";
import {filters} from "./Filters/module.ts";
import {filtersConnections} from "./FiltersConnections/module.ts";
import {getAddressHistory} from "./GetAddressHistory/module.ts";
import {getExpenseSettleStatus} from "./GetExpenseSettleStatus/module.ts";
import {ini} from "./Ini/module.ts";
import {instance} from "./Instance/module.ts";
import {instanceContractorView} from "./InstanceContractorView/module.ts";
import {instanceInformation} from "./InstanceInformation/module.ts";
import {invoiceDocumentViewModel} from "./InvoiceDocumentViewModel/module.ts";
import {invoices} from "./Invoices/module.ts";
import {invoicesExpenses} from "./InvoicesExpenses/module.ts";
import {invoicesPositions} from "./InvoicesPositions/module.ts";
import {kinds} from "./Kinds/module.ts";
import {license} from "./License/module.ts";
import {loadsForPlaces} from "./LoadsForPlaces/module.ts";
import {messagesForUser} from "./MessagesForUser/module.ts";
import {messsage} from "./Messsage/module.ts";
import {modulesGroupAccess} from "./ModulesGroupAccess/module.ts";
import {modulesUserAccess} from "./ModulesUserAccess/module.ts";
import {norm} from "./Norm/module.ts";
import {notes} from "./Notes/module.ts";
import {noteTypes} from "./NoteTypes/module.ts";
import {noteViewModel} from "./NoteViewModel/module.ts";
import {notificationToken} from "./NotificationToken/module.ts";
import {package_} from "./Package/module.ts";
import {packagingTurnover} from "./PackagingTurnover/module.ts";
import {person} from "./Person/module.ts";
import {personDocument} from "./PersonDocument/module.ts";
import {personDocumentType} from "./PersonDocumentType/module.ts";
import {personDocumentValidation} from "./PersonDocumentValidation/module.ts";
import {personValidation} from "./PersonValidation/module.ts";
import {place} from "./Place/module.ts";
import {places} from "./Places/module.ts";
import {planning} from "./Planning/module.ts";
import {planningPlace} from "./PlanningPlace/module.ts";
import {planningWithPlace} from "./PlanningWithPlace/module.ts";
import {portalRules} from "./PortalRules/module.ts";
import {postMessageFromTransport} from "./PostMessageFromTransport/module.ts";
import {printForExpense} from "./PrintForExpense/module.ts";
import {programViewModel} from "./ProgramViewModel/module.ts";
import {recountExpenseForTransport} from "./RecountExpenseForTransport/module.ts";
import {registerProperties} from "./RegisterProperties/module.ts";
import {rejectTransport} from "./RejectTransport/module.ts";
import {removeEditingEntryLockForUser} from "./RemoveEditingEntryLockForUser/module.ts";
import {returnTheExpenseForPlanning} from "./ReturnTheExpenseForPlanning/module.ts";
import {rokTypesTree} from "./RokTypesTree/module.ts";
import {routePolyline} from "./RoutePolyline/module.ts";
import {routeReport} from "./RouteReport/module.ts";
import {routeReportGetViewModel} from "./RouteReportGetViewModel/module.ts";
import {salesDocument} from "./SalesDocument/module.ts";
import {serviceLoginLog} from "./ServiceLoginLog/module.ts";
import {shipment} from "./Shipment/module.ts";
import {shipmentView} from "./ShipmentView/module.ts";
import {shipping} from "./Shipping/module.ts";
import {shippingDocumentKind} from "./ShippingDocumentKind/module.ts";
import {shippingSupervisors} from "./ShippingSupervisors/module.ts";
import {shippingSupervisorsForTransport} from "./ShippingSupervisorsForTransport/module.ts";
import {simplifiedTransport} from "./SimplifiedTransport/module.ts";
import {simplifiedTransportsWithFilter} from "./SimplifiedTransportsWithFilter/module.ts";
import {termsOfContracts} from "./TermsOfContracts/module.ts";
import {theme} from "./Theme/module.ts";
import {toolbarOptions} from "./ToolbarOptions/module.ts";
import {transport} from "./Transport/module.ts";
import {transportFreight} from "./TransportFreight/module.ts";
import {transportMessage} from "./TransportMessage/module.ts";
import {transportOffer} from "./TransportOffer/module.ts";
import {transportShipment} from "./TransportShipment/module.ts";
import {transportsWithFilter} from "./TransportsWithFilter/module.ts";
import {transportTable} from "./TransportTable/module.ts";
import {transportValidation} from "./TransportValidation/module.ts";
import {user} from "./User/module.ts";
import {userClaim} from "./UserClaim/module.ts";
import {userLog} from "./UserLog/module.ts";
import {usersGroups} from "./UsersGroups/module.ts";
import {validateExpense} from "./ValidateExpense/module.ts";
import {vehicles} from "./Vehicles/module.ts";
import {vehiclesActivity} from "./VehiclesActivity/module.ts";
import {vehiclesDataFromTelemetry} from "./VehiclesDataFromTelemetry/module.ts";
import {vehiclesValidation} from "./VehiclesValidation/module.ts";
import {weightUnit} from "./WeightUnit/module.ts";
export class Static {
	public constructor(url: string) {
		this.acceptExpense = new acceptExpense.AcceptExpense(`${url}AcceptExpense`);
		this.acceptExpenseWithValidation =
			new acceptExpenseWithValidation.AcceptExpenseWithValidation(
				`${url}AcceptExpenseWithValidation`,
			);
		this.acceptTransport = new acceptTransport.AcceptTransport(
			`${url}AcceptTransport`,
		);
		this.addEditingEntryLock = new addEditingEntryLock.AddEditingEntryLock(
			`${url}AddEditingEntryLock`,
		);
		this.additionalPlaces = new additionalPlaces.AdditionalPlaces(
			`${url}AdditionalPlaces`,
		);
		this.applicationState = new applicationState.ApplicationState(
			`${url}ApplicationState`,
		);
		this.attachment = new attachment.Attachment(`${url}Attachment`);
		this.attachmentFile = new attachmentFile.AttachmentFile(
			`${url}AttachmentFile`,
		);
		this.audits = new audits.Audits(`${url}Audits`);
		this.bankAccounts = new bankAccounts.BankAccounts(`${url}BankAccounts`);
		this.bankAccountsWithCurrency =
			new bankAccountsWithCurrency.BankAccountsWithCurrency(
				`${url}BankAccountsWithCurrency`,
			);
		this.businessTrip = new businessTrip.BusinessTrip(`${url}BusinessTrip`);
		this.cancelPlanning = new cancelPlanning.CancelPlanning(
			`${url}CancelPlanning`,
		);
		this.changelog = new changelog.Changelog(`${url}Changelog`);
		this.contractorAddress = new contractorAddress.ContractorAddress(
			`${url}ContractorAddress`,
		);
		this.contractorLicense = new contractorLicense.ContractorLicense(
			`${url}ContractorLicense`,
		);
		this.contractors = new contractors.Contractors(`${url}Contractors`);
		this.contractorView = new contractorView.ContractorView(
			`${url}ContractorView`,
		);
		this.currencies = new currencies.Currencies(`${url}Currencies`);
		this.customerPerson = new customerPerson.CustomerPerson(
			`${url}CustomerPerson`,
		);
		this.debtRepayAsync = new debtRepayAsync.DebtRepayAsync(
			`${url}DebtRepayAsync`,
		);
		this.discountDefermentForContractorAndTransport =
			new discountDefermentForContractorAndTransport.DiscountDefermentForContractorAndTransport(
				`${url}DiscountDefermentForContractorAndTransport`,
			);
		this.documentKind = new documentKind.DocumentKind(`${url}DocumentKind`);
		this.driverTelematics = new driverTelematics.DriverTelematics(
			`${url}DriverTelematics`,
		);
		this.editingEntryInfo = new editingEntryInfo.EditingEntryInfo(
			`${url}EditingEntryInfo`,
		);
		this.environmentalProtection =
			new environmentalProtection.EnvironmentalProtection(
				`${url}EnvironmentalProtection`,
			);
		this.expense = new expense.Expense(`${url}Expense`);
		this.expenseCourseData = new expenseCourseData.ExpenseCourseData(
			`${url}ExpenseCourseData`,
		);
		this.expenseDocumentViewModel =
			new expenseDocumentViewModel.ExpenseDocumentViewModel(
				`${url}ExpenseDocumentViewModel`,
			);
		this.expenseGenerateNumber =
			new expenseGenerateNumber.ExpenseGenerateNumber(
				`${url}ExpenseGenerateNumber`,
			);
		this.expenseHeaderWithDefaultValue =
			new expenseHeaderWithDefaultValue.ExpenseHeaderWithDefaultValue(
				`${url}ExpenseHeaderWithDefaultValue`,
			);
		this.expenseNew = new expenseNew.ExpenseNew(`${url}ExpenseNew`);
		this.expensePosition = new expensePosition.ExpensePosition(
			`${url}ExpensePosition`,
		);
		this.expensePositionNew = new expensePositionNew.ExpensePositionNew(
			`${url}ExpensePositionNew`,
		);
		this.fileExtensions = new fileExtensions.FileExtensions(
			`${url}FileExtensions`,
		);
		this.filters = new filters.Filters(`${url}Filters`);
		this.filtersConnections = new filtersConnections.FiltersConnections(
			`${url}FiltersConnections`,
		);
		this.getAddressHistory = new getAddressHistory.GetAddressHistory(
			`${url}GetAddressHistory`,
		);
		this.getExpenseSettleStatus =
			new getExpenseSettleStatus.GetExpenseSettleStatus(
				`${url}GetExpenseSettleStatus`,
			);
		this.ini = new ini.Ini(`${url}Ini`);
		this.instance = new instance.Instance(`${url}Instance`);
		this.instanceContractorView =
			new instanceContractorView.InstanceContractorView(
				`${url}InstanceContractorView`,
			);
		this.instanceInformation = new instanceInformation.InstanceInformation(
			`${url}InstanceInformation`,
		);
		this.invoiceDocumentViewModel =
			new invoiceDocumentViewModel.InvoiceDocumentViewModel(
				`${url}InvoiceDocumentViewModel`,
			);
		this.invoices = new invoices.Invoices(`${url}Invoices`);
		this.invoicesExpenses = new invoicesExpenses.InvoicesExpenses(
			`${url}InvoicesExpenses`,
		);
		this.invoicesPositions = new invoicesPositions.InvoicesPositions(
			`${url}InvoicesPositions`,
		);
		this.kinds = new kinds.Kinds(`${url}Kinds`);
		this.license = new license.License(`${url}License`);
		this.loadsForPlaces = new loadsForPlaces.LoadsForPlaces(
			`${url}LoadsForPlaces`,
		);
		this.messagesForUser = new messagesForUser.MessagesForUser(
			`${url}MessagesForUser`,
		);
		this.messsage = new messsage.Messsage(`${url}Messsage`);
		this.modulesGroupAccess = new modulesGroupAccess.ModulesGroupAccess(
			`${url}ModulesGroupAccess`,
		);
		this.modulesUserAccess = new modulesUserAccess.ModulesUserAccess(
			`${url}ModulesUserAccess`,
		);
		this.norm = new norm.Norm(`${url}Norm`);
		this.notes = new notes.Notes(`${url}Notes`);
		this.noteTypes = new noteTypes.NoteTypes(`${url}NoteTypes`);
		this.noteViewModel = new noteViewModel.NoteViewModel(`${url}NoteViewModel`);
		this.notificationToken = new notificationToken.NotificationToken(
			`${url}NotificationToken`,
		);
		this.package_ = new package_.Package(`${url}Package`);
		this.packagingTurnover = new packagingTurnover.PackagingTurnover(
			`${url}PackagingTurnover`,
		);
		this.person = new person.Person(`${url}Person`);
		this.personDocument = new personDocument.PersonDocument(
			`${url}PersonDocument`,
		);
		this.personDocumentType = new personDocumentType.PersonDocumentType(
			`${url}PersonDocumentType`,
		);
		this.personDocumentValidation =
			new personDocumentValidation.PersonDocumentValidation(
				`${url}PersonDocumentValidation`,
			);
		this.personValidation = new personValidation.PersonValidation(
			`${url}PersonValidation`,
		);
		this.place = new place.Place(`${url}Place`);
		this.places = new places.Places(`${url}Places`);
		this.planning = new planning.Planning(`${url}Planning`);
		this.planningPlace = new planningPlace.PlanningPlace(`${url}PlanningPlace`);
		this.planningWithPlace = new planningWithPlace.PlanningWithPlace(
			`${url}PlanningWithPlace`,
		);
		this.portalRules = new portalRules.PortalRules(`${url}PortalRules`);
		this.postMessageFromTransport =
			new postMessageFromTransport.PostMessageFromTransport(
				`${url}PostMessageFromTransport`,
			);
		this.printForExpense = new printForExpense.PrintForExpense(
			`${url}PrintForExpense`,
		);
		this.programViewModel = new programViewModel.ProgramViewModel(
			`${url}ProgramViewModel`,
		);
		this.recountExpenseForTransport =
			new recountExpenseForTransport.RecountExpenseForTransport(
				`${url}RecountExpenseForTransport`,
			);
		this.registerProperties = new registerProperties.RegisterProperties(
			`${url}RegisterProperties`,
		);
		this.rejectTransport = new rejectTransport.RejectTransport(
			`${url}RejectTransport`,
		);
		this.removeEditingEntryLockForUser =
			new removeEditingEntryLockForUser.RemoveEditingEntryLockForUser(
				`${url}RemoveEditingEntryLockForUser`,
			);
		this.returnTheExpenseForPlanning =
			new returnTheExpenseForPlanning.ReturnTheExpenseForPlanning(
				`${url}ReturnTheExpenseForPlanning`,
			);
		this.rokTypesTree = new rokTypesTree.RokTypesTree(`${url}RokTypesTree`);
		this.routePolyline = new routePolyline.RoutePolyline(`${url}RoutePolyline`);
		this.routeReport = new routeReport.RouteReport(`${url}RouteReport`);
		this.routeReportGetViewModel =
			new routeReportGetViewModel.RouteReportGetViewModel(
				`${url}RouteReportGetViewModel`,
			);
		this.salesDocument = new salesDocument.SalesDocument(`${url}SalesDocument`);
		this.serviceLoginLog = new serviceLoginLog.ServiceLoginLog(
			`${url}ServiceLoginLog`,
		);
		this.shipment = new shipment.Shipment(`${url}Shipment`);
		this.shipmentView = new shipmentView.ShipmentView(`${url}ShipmentView`);
		this.shipping = new shipping.Shipping(`${url}Shipping`);
		this.shippingDocumentKind = new shippingDocumentKind.ShippingDocumentKind(
			`${url}ShippingDocumentKind`,
		);
		this.shippingSupervisors = new shippingSupervisors.ShippingSupervisors(
			`${url}ShippingSupervisors`,
		);
		this.shippingSupervisorsForTransport =
			new shippingSupervisorsForTransport.ShippingSupervisorsForTransport(
				`${url}ShippingSupervisorsForTransport`,
			);
		this.simplifiedTransport = new simplifiedTransport.SimplifiedTransport(
			`${url}SimplifiedTransport`,
		);
		this.simplifiedTransportsWithFilter =
			new simplifiedTransportsWithFilter.SimplifiedTransportsWithFilter(
				`${url}SimplifiedTransportsWithFilter`,
			);
		this.termsOfContracts = new termsOfContracts.TermsOfContracts(
			`${url}TermsOfContracts`,
		);
		this.theme = new theme.Theme(`${url}Theme`);
		this.toolbarOptions = new toolbarOptions.ToolbarOptions(
			`${url}ToolbarOptions`,
		);
		this.transport = new transport.Transport(`${url}Transport`);
		this.transportFreight = new transportFreight.TransportFreight(
			`${url}Transport/Freight`,
		);
		this.transportMessage = new transportMessage.TransportMessage(
			`${url}TransportMessage`,
		);
		this.transportOffer = new transportOffer.TransportOffer(
			`${url}TransportOffer`,
		);
		this.transportShipment = new transportShipment.TransportShipment(
			`${url}TransportShipment`,
		);
		this.transportsWithFilter = new transportsWithFilter.TransportsWithFilter(
			`${url}TransportsWithFilter`,
		);
		this.transportTable = new transportTable.TransportTable(
			`${url}TransportTable`,
		);
		this.transportValidation = new transportValidation.TransportValidation(
			`${url}TransportValidation`,
		);
		this.user = new user.User(`${url}User`);
		this.userClaim = new userClaim.UserClaim(`${url}UserClaim`);
		this.userLog = new userLog.UserLog(`${url}UserLog`);
		this.usersGroups = new usersGroups.UsersGroups(`${url}UsersGroups`);
		this.validateExpense = new validateExpense.ValidateExpense(
			`${url}ValidateExpense`,
		);
		this.vehicles = new vehicles.Vehicles(`${url}Vehicles`);
		this.vehiclesActivity = new vehiclesActivity.VehiclesActivity(
			`${url}VehiclesActivity`,
		);
		this.vehiclesDataFromTelemetry =
			new vehiclesDataFromTelemetry.VehiclesDataFromTelemetry(
				`${url}VehiclesDataFromTelemetry`,
			);
		this.vehiclesValidation = new vehiclesValidation.VehiclesValidation(
			`${url}VehiclesValidation`,
		);
		this.weightUnit = new weightUnit.WeightUnit(`${url}WeightUnit`);
	}
	public readonly acceptExpense: acceptExpense.AcceptExpense;
	public readonly acceptExpenseWithValidation: acceptExpenseWithValidation.AcceptExpenseWithValidation;
	public readonly acceptTransport: acceptTransport.AcceptTransport;
	public readonly addEditingEntryLock: addEditingEntryLock.AddEditingEntryLock;
	public readonly additionalPlaces: additionalPlaces.AdditionalPlaces;
	public readonly applicationState: applicationState.ApplicationState;
	public readonly attachment: attachment.Attachment;
	public readonly attachmentFile: attachmentFile.AttachmentFile;
	public readonly audits: audits.Audits;
	public readonly bankAccounts: bankAccounts.BankAccounts;
	public readonly bankAccountsWithCurrency: bankAccountsWithCurrency.BankAccountsWithCurrency;
	public readonly businessTrip: businessTrip.BusinessTrip;
	public readonly cancelPlanning: cancelPlanning.CancelPlanning;
	public readonly changelog: changelog.Changelog;
	public readonly contractorAddress: contractorAddress.ContractorAddress;
	public readonly contractorLicense: contractorLicense.ContractorLicense;
	public readonly contractors: contractors.Contractors;
	public readonly contractorView: contractorView.ContractorView;
	public readonly currencies: currencies.Currencies;
	public readonly customerPerson: customerPerson.CustomerPerson;
	public readonly debtRepayAsync: debtRepayAsync.DebtRepayAsync;
	public readonly discountDefermentForContractorAndTransport: discountDefermentForContractorAndTransport.DiscountDefermentForContractorAndTransport;
	public readonly documentKind: documentKind.DocumentKind;
	public readonly driverTelematics: driverTelematics.DriverTelematics;
	public readonly editingEntryInfo: editingEntryInfo.EditingEntryInfo;
	public readonly environmentalProtection: environmentalProtection.EnvironmentalProtection;
	public readonly expense: expense.Expense;
	public readonly expenseCourseData: expenseCourseData.ExpenseCourseData;
	public readonly expenseDocumentViewModel: expenseDocumentViewModel.ExpenseDocumentViewModel;
	public readonly expenseGenerateNumber: expenseGenerateNumber.ExpenseGenerateNumber;
	public readonly expenseHeaderWithDefaultValue: expenseHeaderWithDefaultValue.ExpenseHeaderWithDefaultValue;
	public readonly expenseNew: expenseNew.ExpenseNew;
	public readonly expensePosition: expensePosition.ExpensePosition;
	public readonly expensePositionNew: expensePositionNew.ExpensePositionNew;
	public readonly fileExtensions: fileExtensions.FileExtensions;
	public readonly filters: filters.Filters;
	public readonly filtersConnections: filtersConnections.FiltersConnections;
	public readonly getAddressHistory: getAddressHistory.GetAddressHistory;
	public readonly getExpenseSettleStatus: getExpenseSettleStatus.GetExpenseSettleStatus;
	public readonly ini: ini.Ini;
	public readonly instance: instance.Instance;
	public readonly instanceContractorView: instanceContractorView.InstanceContractorView;
	public readonly instanceInformation: instanceInformation.InstanceInformation;
	public readonly invoiceDocumentViewModel: invoiceDocumentViewModel.InvoiceDocumentViewModel;
	public readonly invoices: invoices.Invoices;
	public readonly invoicesExpenses: invoicesExpenses.InvoicesExpenses;
	public readonly invoicesPositions: invoicesPositions.InvoicesPositions;
	public readonly kinds: kinds.Kinds;
	public readonly license: license.License;
	public readonly loadsForPlaces: loadsForPlaces.LoadsForPlaces;
	public readonly messagesForUser: messagesForUser.MessagesForUser;
	public readonly messsage: messsage.Messsage;
	public readonly modulesGroupAccess: modulesGroupAccess.ModulesGroupAccess;
	public readonly modulesUserAccess: modulesUserAccess.ModulesUserAccess;
	public readonly norm: norm.Norm;
	public readonly notes: notes.Notes;
	public readonly noteTypes: noteTypes.NoteTypes;
	public readonly noteViewModel: noteViewModel.NoteViewModel;
	public readonly notificationToken: notificationToken.NotificationToken;
	public readonly package_: package_.Package;
	public readonly packagingTurnover: packagingTurnover.PackagingTurnover;
	public readonly person: person.Person;
	public readonly personDocument: personDocument.PersonDocument;
	public readonly personDocumentType: personDocumentType.PersonDocumentType;
	public readonly personDocumentValidation: personDocumentValidation.PersonDocumentValidation;
	public readonly personValidation: personValidation.PersonValidation;
	public readonly place: place.Place;
	public readonly places: places.Places;
	public readonly planning: planning.Planning;
	public readonly planningPlace: planningPlace.PlanningPlace;
	public readonly planningWithPlace: planningWithPlace.PlanningWithPlace;
	public readonly portalRules: portalRules.PortalRules;
	public readonly postMessageFromTransport: postMessageFromTransport.PostMessageFromTransport;
	public readonly printForExpense: printForExpense.PrintForExpense;
	public readonly programViewModel: programViewModel.ProgramViewModel;
	public readonly recountExpenseForTransport: recountExpenseForTransport.RecountExpenseForTransport;
	public readonly registerProperties: registerProperties.RegisterProperties;
	public readonly rejectTransport: rejectTransport.RejectTransport;
	public readonly removeEditingEntryLockForUser: removeEditingEntryLockForUser.RemoveEditingEntryLockForUser;
	public readonly returnTheExpenseForPlanning: returnTheExpenseForPlanning.ReturnTheExpenseForPlanning;
	public readonly rokTypesTree: rokTypesTree.RokTypesTree;
	public readonly routePolyline: routePolyline.RoutePolyline;
	public readonly routeReport: routeReport.RouteReport;
	public readonly routeReportGetViewModel: routeReportGetViewModel.RouteReportGetViewModel;
	public readonly salesDocument: salesDocument.SalesDocument;
	public readonly serviceLoginLog: serviceLoginLog.ServiceLoginLog;
	public readonly shipment: shipment.Shipment;
	public readonly shipmentView: shipmentView.ShipmentView;
	public readonly shipping: shipping.Shipping;
	public readonly shippingDocumentKind: shippingDocumentKind.ShippingDocumentKind;
	public readonly shippingSupervisors: shippingSupervisors.ShippingSupervisors;
	public readonly shippingSupervisorsForTransport: shippingSupervisorsForTransport.ShippingSupervisorsForTransport;
	public readonly simplifiedTransport: simplifiedTransport.SimplifiedTransport;
	public readonly simplifiedTransportsWithFilter: simplifiedTransportsWithFilter.SimplifiedTransportsWithFilter;
	public readonly termsOfContracts: termsOfContracts.TermsOfContracts;
	public readonly theme: theme.Theme;
	public readonly toolbarOptions: toolbarOptions.ToolbarOptions;
	public readonly transport: transport.Transport;
	public readonly transportFreight: transportFreight.TransportFreight;
	public readonly transportMessage: transportMessage.TransportMessage;
	public readonly transportOffer: transportOffer.TransportOffer;
	public readonly transportShipment: transportShipment.TransportShipment;
	public readonly transportsWithFilter: transportsWithFilter.TransportsWithFilter;
	public readonly transportTable: transportTable.TransportTable;
	public readonly transportValidation: transportValidation.TransportValidation;
	public readonly user: user.User;
	public readonly userClaim: userClaim.UserClaim;
	public readonly userLog: userLog.UserLog;
	public readonly usersGroups: usersGroups.UsersGroups;
	public readonly validateExpense: validateExpense.ValidateExpense;
	public readonly vehicles: vehicles.Vehicles;
	public readonly vehiclesActivity: vehiclesActivity.VehiclesActivity;
	public readonly vehiclesDataFromTelemetry: vehiclesDataFromTelemetry.VehiclesDataFromTelemetry;
	public readonly vehiclesValidation: vehiclesValidation.VehiclesValidation;
	public readonly weightUnit: weightUnit.WeightUnit;
}

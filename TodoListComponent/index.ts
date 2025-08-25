import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { Todo, TodoApp, TodoAppProps } from "./TodoApp";
import React from "react";
import * as ReactDOM from "react-dom";

export class TodoListComponent
  implements ComponentFramework.StandardControl<IInputs, IOutputs>
{
  private notifyOutputChanged!: () => void;
  private todos: Todo[] = [];
  private container!: HTMLDivElement;

  /**
   * Empty constructor.
   */
  constructor() {
    // Empty
  }

  /**
   * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
   * Data-set values are not initialized here, use updateView.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
   * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
   * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
   * @param container If a control is marked control-type='standard', it will receive an empty div element within which it can render its content.
   */
  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    // Add control initialization code
    this.container = container;
    this.notifyOutputChanged = notifyOutputChanged;
  }

  /**
   * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
   * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
   */
  //   public updateView(
  //     context: ComponentFramework.Context<IInputs>
  //   ): React.ReactElement {
  //     // Add code to update control view
  //     let rawTasks = context?.parameters?.todolistProperty?.raw ?? "[]";

  //     try {
  //       this.todos = JSON.parse(rawTasks);
  //     } catch {
  //       this.todos = [];
  //     }

  //     const props: TodoAppProps = {
  //       task: this.todos,
  //       onChange: (updatedTodo) => {
  //         this.todos = updatedTodo;
  //         this.notifyOutputChanged();
  //       },
  //     };

  //     return React.createElement(TodoApp);
  //   }
  public updateView(context: ComponentFramework.Context<IInputs>): void {
    // Get and parse tasks
    const rawTasks = context.parameters.todolistProperty.raw ?? "[]";
    try {
      this.todos = JSON.parse(rawTasks);
    } catch (e) {
      this.todos = [];
    }

    // Props to pass to React component
    const props: TodoAppProps = {
      task: this.todos,
      onChange: (updatedTodos) => {
        this.todos = updatedTodos;
        this.notifyOutputChanged();
      },
    };
    // ReactDOM.render(<TodoApp {...props} />,this.container)
    // Render the React component
    ReactDOM.render(React.createElement(TodoApp, props), this.container);
  }

  /**
   * It is called by the framework prior to a control receiving new data.
   * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
   */
  public getOutputs(): IOutputs {
    return {
      todolistProperty: JSON.stringify(this.todos),
    };
  }

  /**
   * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
   * i.e. cancelling any pending remote calls, removing listeners, etc.
   */
  public destroy(): void {
    // Add code to cleanup control if necessary
  }
}

import Event from "./Events";

const Calendar = ()=>{
    return(
        <div className="Calendar">
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>Sunday</th>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                        
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="time">8am</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                     <tr>
                        <td className="time">9am</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                     <tr>
                        <td className="time">10am</td>
                        <Event event='Uno' color='red' location="My home"/>
                        <td></td>
                        <td></td>
                        <Event event='Waterfall Park' color='blue' location="Brians's House" />
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                     <tr>
                        <td className="time">11am</td>
                        <Event event='Uno' color='red' location="My home"/>
                        <td></td>
                        <td></td>
                        <Event event='Waterfall Park' color='blue' location="Brians's House" />
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                     <tr>
                        <td className="time">12pm</td>
                        <Event event='Monoploy' color='green' location="My home"/>
                        <td></td>
                        <td></td>
                        <Event event='Waterfall Park' color='blue' location="Brians's House" />
                        <td></td>
                        <Event event="BOTC TB" color="red" location="Max's House"/>
                        <td></td>
                    </tr>
                     <tr>
                        <td className="time">1pm</td>
                        <Event event='Monoploy' color='green' location="My home"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event="BOTC TB" color="red" location="Max's House"/>
                        <td></td>
                    </tr>
                     <tr>
                        <td className="time">2pm</td>
                        <Event event='Monoploy' color='green' location="My home"/>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event="BOTC TB" color="red" location="Max's House"/>
                        <Event event="BOTC S&V" color="purple" location="My House"/>
                    </tr>
                     <tr>
                        <td className="time">3pm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Poker' color='green' location="TBT" />
                        <td></td>
                        <Event event="BOTC TB" color="red" location="Max's House"/>
                        <Event event="BOTC S&V" color="purple" location="My House"/>
                    </tr>
                     <tr>
                        <td className="time">4pm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Poker' color='green' location="TBT" />
                        <td></td>
                        <td></td>
                        <Event event="BOTC S&V" color="purple" location="My House"/>
                    </tr>
                     <tr>
                        <td className="time">5pm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Poker' color='green' location="TBT" />
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    
                </tbody>
            </table>

        </div>
    )
}

export default Calendar;
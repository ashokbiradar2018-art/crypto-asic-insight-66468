import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Wifi, Cpu, Activity, Zap, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

const IoTSimulator = () => {
  // Dummy IoT device data
  const [devices] = useState([
    {
      id: "iot-device-001",
      name: "Smart Sensor Node",
      type: "Temperature/Humidity",
      status: "online",
      battery: 87,
      signalStrength: 85,
      lastUpdate: "2 minutes ago",
      location: "Building A - Floor 3",
      temperature: 23.5,
      humidity: 45.2,
    },
    {
      id: "iot-device-002",
      name: "Security Camera",
      type: "Video Surveillance",
      status: "online",
      battery: 92,
      signalStrength: 78,
      lastUpdate: "1 minute ago",
      location: "Building B - Entrance",
      temperature: 22.1,
      humidity: 42.8,
    },
    {
      id: "iot-device-003",
      name: "Motion Detector",
      type: "Motion Sensor",
      status: "offline",
      battery: 23,
      signalStrength: 45,
      lastUpdate: "15 minutes ago",
      location: "Building C - Storage",
      temperature: 24.3,
      humidity: 48.5,
    },
    {
      id: "iot-device-004",
      name: "Air Quality Monitor",
      type: "Environmental",
      status: "online",
      battery: 65,
      signalStrength: 92,
      lastUpdate: "30 seconds ago",
      location: "Building A - Lobby",
      temperature: 22.8,
      humidity: 43.1,
    },
    {
      id: "iot-device-005",
      name: "Smart Lock",
      type: "Access Control",
      status: "online",
      battery: 41,
      signalStrength: 88,
      lastUpdate: "5 minutes ago",
      location: "Building B - Main Door",
      temperature: 21.9,
      humidity: 44.7,
    },
    {
      id: "iot-device-006",
      name: "Water Leak Detector",
      type: "Safety Sensor",
      status: "online",
      battery: 94,
      signalStrength: 76,
      lastUpdate: "3 minutes ago",
      location: "Building A - Basement",
      temperature: 19.5,
      humidity: 52.3,
    },
  ]);

  const onlineDevices = devices.filter(d => d.status === "online").length;
  const totalDevices = devices.length;
  const avgBattery = Math.round(devices.reduce((sum, d) => sum + d.battery, 0) / devices.length);
  const avgSignal = Math.round(devices.reduce((sum, d) => sum + d.signalStrength, 0) / devices.length);

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <Link to="/">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <h1 className="text-4xl font-bold neon-text">IoT Device Monitor</h1>
            <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">
              <Clock className="mr-1 h-3 w-3" />
              In Progress
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Real-time monitoring and management of IoT devices
          </p>
        </div>

        {/* Status Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="tech-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Devices</p>
                <p className="text-3xl font-bold text-primary">{totalDevices}</p>
              </div>
              <Wifi className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="tech-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Online Devices</p>
                <p className="text-3xl font-bold text-tech-green">{onlineDevices}</p>
                <p className="text-xs text-tech-green mt-2">
                  {Math.round((onlineDevices / totalDevices) * 100)}% active
                </p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-tech-green opacity-50" />
            </div>
          </Card>

          <Card className="tech-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Battery</p>
                <p className="text-3xl font-bold text-primary">{avgBattery}%</p>
              </div>
              <Zap className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="tech-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Signal</p>
                <p className="text-3xl font-bold text-primary">{avgSignal}%</p>
              </div>
              <Activity className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>
        </div>

        {/* In Progress Notice */}
        <Card className="tech-card p-6 border-yellow-500/30 bg-yellow-500/10">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-yellow-400 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-yellow-400 mb-2">Feature In Development</h3>
              <p className="text-sm text-muted-foreground">
                This IoT monitoring page is currently under development. The data shown above is for demonstration purposes only.
                Full functionality including real-time device communication, data analytics, and device management will be available soon.
              </p>
            </div>
          </div>
        </Card>

        {/* Device List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary">Connected Devices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {devices.map((device) => (
              <Card key={device.id} className="tech-card p-6 hover:cyber-border transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold">{device.name}</h3>
                        {device.status === "online" ? (
                          <Badge className="bg-tech-green/20 text-tech-green border-tech-green/50">
                            Online
                          </Badge>
                        ) : (
                          <Badge className="bg-destructive/20 text-destructive border-destructive/50">
                            Offline
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{device.type}</p>
                    </div>
                    <Cpu className="w-6 h-6 text-primary opacity-50" />
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">{device.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last Update:</span>
                      <span className="font-medium">{device.lastUpdate}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Battery:</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              device.battery > 50
                                ? "bg-tech-green"
                                : device.battery > 20
                                ? "bg-yellow-500"
                                : "bg-destructive"
                            }`}
                            style={{ width: `${device.battery}%` }}
                          />
                        </div>
                        <span className="font-medium w-10 text-right">{device.battery}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Signal:</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${device.signalStrength}%` }}
                          />
                        </div>
                        <span className="font-medium w-10 text-right">{device.signalStrength}%</span>
                      </div>
                    </div>
                  </div>

                  {device.temperature && (
                    <div className="pt-2 border-t border-border">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Temperature:</span>
                          <p className="font-bold text-primary">{device.temperature}°C</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Humidity:</span>
                          <p className="font-bold text-secondary">{device.humidity}%</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IoTSimulator;

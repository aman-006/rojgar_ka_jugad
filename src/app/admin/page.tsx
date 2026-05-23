'use client';

import { useState } from 'react';
import { 
  Users, 
  BookOpen, 
  FileText, 
  BarChart3, 
  ShieldAlert, 
  Plus, 
  Search, 
  Trash2, 
  Edit,
  TrendingUp,
  LayoutDashboard,
  CreditCard,
  Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// --- Mock Data ---

const INITIAL_COURSES = [
  { id: 'C1', title: 'SSC CGL 2024 Target Batch', price: '₹999', students: 1250, status: 'Active' },
  { id: 'C2', title: 'Complete Mathematics Foundation', price: '₹499', students: 850, status: 'Active' },
  { id: 'C3', title: 'Reasoning Mastery Course', price: '₹399', students: 620, status: 'Active' },
];

const INITIAL_TESTS = [
  { id: 'T1', title: 'Full Mock Test - SSC CGL 01', category: 'SSC CGL', questions: 100, status: 'Published' },
  { id: 'T2', title: 'Sectional Test: Quantitative Aptitude', category: 'Mathematics', questions: 25, status: 'Published' },
  { id: 'T3', title: 'Previous Year Paper: 2023 Tier 1', category: 'SSC CGL', questions: 100, status: 'Draft' },
];

const INITIAL_STUDENTS = [
  { id: 'STU_001', name: 'Rahul Sharma', email: 'rahul@example.com', sub: 'Mega Pass', joined: '2024-01-15' },
  { id: 'STU_002', name: 'Priya Singh', email: 'priya@example.com', sub: 'Course Only', joined: '2024-02-10' },
  { id: 'STU_003', name: 'Ankit Kumar', email: 'ankit@example.com', sub: 'Free Tier', joined: '2024-03-05' },
];

const ALERTS = [
  { id: 'STU_9021', type: 'Dual Login Attempt', device: 'MI_NOTE_10', time: '10:24 AM' },
  { id: 'STU_4822', type: 'Screen Recording Blocked', device: 'SAMSUNG_S21', time: '09:45 AM' },
  { id: 'STU_1120', type: 'Dual Login Attempt', device: 'IPHONE_13', time: '08:12 AM' },
];

// --- Components ---

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [tests, setTests] = useState(INITIAL_TESTS);
  const [students] = useState(INITIAL_STUDENTS);

  // Form States
  const [newCourse, setNewCourse] = useState({ title: '', price: '', category: '' });
  const [newTest, setNewTest] = useState({ title: '', category: '', questions: '' });

  const addCourse = () => {
    if (!newCourse.title || !newCourse.price) return;
    const course = {
      id: `C${courses.length + 1}`,
      title: newCourse.title,
      price: `₹${newCourse.price}`,
      students: 0,
      status: 'Active'
    };
    setCourses([course, ...courses]);
    setNewCourse({ title: '', price: '', category: '' });
  };

  const addTest = () => {
    if (!newTest.title || !newTest.category) return;
    const test = {
      id: `T${tests.length + 1}`,
      title: newTest.title,
      category: newTest.category,
      questions: parseInt(newTest.questions) || 0,
      status: 'Published'
    };
    setTests([test, ...tests]);
    setNewTest({ title: '', category: '', questions: '' });
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const deleteTest = (id: string) => {
    setTests(tests.filter(t => t.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Students', value: '12,482', change: '+12%', color: 'text-blue-600', icon: <Users className="h-4 w-4" /> },
                { label: 'Active Subscriptions', value: '8,291', change: '+5%', color: 'text-green-600', icon: <TrendingUp className="h-4 w-4" /> },
                { label: 'Revenue (MTD)', value: '₹4,82,000', change: '+18%', color: 'text-purple-600', icon: <CreditCard className="h-4 w-4" /> },
                { label: 'Piracy Alerts', value: '3', change: '-2', color: 'text-red-600', icon: <ShieldAlert className="h-4 w-4" /> },
              ].map((stat) => (
                <Card key={stat.label}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-black uppercase text-gray-500 tracking-wider">
                      {stat.label}
                    </CardTitle>
                    <div className={`${stat.color} opacity-80`}>{stat.icon}</div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-black">{stat.value}</div>
                    <p className={`text-[10px] font-bold ${stat.color} mt-1`}>{stat.change} from last month</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Activity */}
            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-gray-50/50 dark:bg-zinc-900/50 border-b dark:border-zinc-800">
                <CardTitle className="text-sm font-black flex items-center gap-2">
                  <Lock className="h-4 w-4 text-red-500" /> Recent Security Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 uppercase text-[10px] font-black">
                      <tr>
                        <th className="px-6 py-4">Student ID</th>
                        <th className="px-6 py-4">Alert Type</th>
                        <th className="px-6 py-4">Device ID</th>
                        <th className="px-6 py-4">Timestamp</th>
                        <th className="px-6 py-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y dark:divide-zinc-800">
                      {ALERTS.map((row) => (
                        <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                          <td className="px-6 py-4 font-bold">{row.id}</td>
                          <td className="px-6 py-4">
                            <Badge variant="outline" className="text-red-600 border-red-100 bg-red-50 dark:bg-red-950/20 dark:border-red-900">
                              {row.type}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 font-mono text-xs opacity-60">{row.device}</td>
                          <td className="px-6 py-4 text-gray-500">{row.time}</td>
                          <td className="px-6 py-4">
                            <Button variant="ghost" size="sm" className="text-blue-600 font-bold hover:text-blue-700">Review</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'Courses':
        return (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black">Manage Courses</h2>
              <Dialog>
                <DialogTrigger render={
                  <Button className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold">
                    <Plus className="h-4 w-4 mr-2" /> Add New Course
                  </Button>
                } />
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Course</DialogTitle>
                    <DialogDescription>
                      Fill in the details to launch a new learning module.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title">Course Title</Label>
                      <Input 
                        id="title" 
                        placeholder="e.g. SSC CGL 2025 Crash Course" 
                        value={newCourse.title}
                        onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input 
                        id="price" 
                        type="number" 
                        placeholder="499" 
                        value={newCourse.price}
                        onChange={(e) => setNewCourse({...newCourse, price: e.target.value})}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="category">Category</Label>
                      <Input 
                        id="category" 
                        placeholder="e.g. Mathematics" 
                        value={newCourse.category}
                        onChange={(e) => setNewCourse({...newCourse, category: e.target.value})}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="bg-blue-600" onClick={addCourse}>Create Course</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 uppercase text-[10px] font-black">
                    <tr>
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Course Name</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Students</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y dark:divide-zinc-800">
                    {courses.map((course) => (
                      <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-400">{course.id}</td>
                        <td className="px-6 py-4 font-bold">{course.title}</td>
                        <td className="px-6 py-4 font-black text-blue-600">{course.price}</td>
                        <td className="px-6 py-4 font-medium">{course.students.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <Badge className="bg-green-50 text-green-600 border-none px-2 py-0.5 rounded text-[10px]">
                            {course.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-600">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-gray-400 hover:text-red-600"
                            onClick={() => deleteCourse(course.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        );

      case 'Test Series':
        return (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black">Test Management</h2>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-xl font-bold border-gray-200 hidden sm:block">
                  Bulk Import (CSV)
                </Button>
                <Dialog>
                  <DialogTrigger render={
                    <Button className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                      <Plus className="h-4 w-4 mr-2" /> Upload New Test
                    </Button>
                  } />
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Upload Mock Test</DialogTitle>
                    <DialogDescription>
                      Configure a new test for the mock test engine.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="t-title">Test Title</Label>
                      <Input 
                        id="t-title" 
                        placeholder="e.g. Railways NTPC Mock 05" 
                        value={newTest.title}
                        onChange={(e) => setNewTest({...newTest, title: e.target.value})}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="t-cat">Category</Label>
                      <Input 
                        id="t-cat" 
                        placeholder="e.g. Railways" 
                        value={newTest.category}
                        onChange={(e) => setNewTest({...newTest, category: e.target.value})}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="t-ques">No. of Questions</Label>
                      <Input 
                        id="t-ques" 
                        type="number" 
                        placeholder="100" 
                        value={newTest.questions}
                        onChange={(e) => setNewTest({...newTest, questions: e.target.value})}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="bg-indigo-600" onClick={addTest}>Publish Test</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              </div>
            </div>

            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 uppercase text-[10px] font-black">
                    <tr>
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Test Name</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Questions</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y dark:divide-zinc-800">
                    {tests.map((test) => (
                      <tr key={test.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-400">{test.id}</td>
                        <td className="px-6 py-4 font-bold">{test.title}</td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className="text-[10px] font-bold">{test.category}</Badge>
                        </td>
                        <td className="px-6 py-4 font-medium">{test.questions}</td>
                        <td className="px-6 py-4">
                          <Badge className={`${test.status === 'Published' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'} border-none px-2 py-0.5 rounded text-[10px]`}>
                            {test.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-gray-400 hover:text-red-600"
                            onClick={() => deleteTest(test.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        );

      case 'Students':
        return (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
             <div className="flex justify-between items-center">
              <h2 className="text-xl font-black">Student Database</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input placeholder="Search students..." className="pl-9 w-64 rounded-xl border-gray-200" />
              </div>
            </div>

            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 uppercase text-[10px] font-black">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Subscription</th>
                      <th className="px-6 py-4">Joined Date</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y dark:divide-zinc-800">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50 transition-colors">
                        <td className="px-6 py-4 font-bold">{student.name}</td>
                        <td className="px-6 py-4 text-gray-500">{student.email}</td>
                        <td className="px-6 py-4">
                           <Badge className="bg-blue-50 text-blue-600 border-none font-bold text-[10px]">
                             {student.sub}
                           </Badge>
                        </td>
                        <td className="px-6 py-4 text-gray-400">{student.joined}</td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="outline" size="sm" className="rounded-lg text-xs font-bold">View Profile</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        );

      case 'Payments':
        return (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-black text-gray-400 uppercase">Daily Collections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-black">₹42,500</div>
                  <div className="text-[10px] text-green-600 font-bold mt-1">+8% from yesterday</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-black text-gray-400 uppercase">Pending Settlements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-black">₹1,12,000</div>
                  <div className="text-[10px] text-orange-600 font-bold mt-1">Expected by Tuesday</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-black text-gray-400 uppercase">Refund Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-black">0.42%</div>
                  <div className="text-[10px] text-blue-600 font-bold mt-1">Within healthy range</div>
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-[2rem] border-none shadow-sm overflow-hidden">
              <CardHeader className="border-b dark:border-zinc-800">
                <CardTitle className="text-sm font-black">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 uppercase text-[10px] font-black">
                    <tr>
                      <th className="px-6 py-4">Transaction ID</th>
                      <th className="px-6 py-4">Student</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y dark:divide-zinc-800">
                    {[
                      { id: 'TXN_8821', student: 'Rahul Sharma', amount: '₹999', status: 'Success', method: 'UPI' },
                      { id: 'TXN_8820', student: 'Amit Patil', amount: '₹499', status: 'Success', method: 'Card' },
                      { id: 'TXN_8819', student: 'Sita Ram', amount: '₹1,999', status: 'Failed', method: 'UPI' },
                    ].map((txn) => (
                      <tr key={txn.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                        <td className="px-6 py-4 font-mono text-xs">{txn.id}</td>
                        <td className="px-6 py-4 font-bold">{txn.student}</td>
                        <td className="px-6 py-4 font-black">{txn.amount}</td>
                        <td className="px-6 py-4">
                          <Badge className={`${txn.status === 'Success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'} border-none text-[10px]`}>
                            {txn.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-gray-500 font-medium">{txn.method}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        );

      case 'Analytics':
        return (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="h-80 flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-sm font-black">User Growth (Last 30 Days)</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex items-end gap-2 pb-6 px-8">
                     {[40, 60, 45, 90, 65, 80, 100, 120, 110, 140].map((h, i) => (
                       <div key={i} className="flex-1 bg-blue-600/20 hover:bg-blue-600 rounded-t-sm transition-all relative group" style={{ height: `${h}%` }}>
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            {h*10}
                          </div>
                       </div>
                     ))}
                  </CardContent>
                </Card>

                <Card className="h-80">
                  <CardHeader>
                    <CardTitle className="text-sm font-black">Top Selling Categories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {[
                      { label: 'SSC Exams', val: 75, color: 'bg-blue-600' },
                      { label: 'Banking', val: 55, color: 'bg-indigo-600' },
                      { label: 'Railways', val: 40, color: 'bg-purple-600' },
                      { label: 'State Police', val: 25, color: 'bg-zinc-600' },
                    ].map((item) => (
                      <div key={item.label} className="space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                          <span>{item.label}</span>
                          <span>{item.val}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                           <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }} />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-gray-400 text-[10px] font-black uppercase mb-1">Avg. Watch Time</div>
                    <div className="text-2xl font-black">42m 15s</div>
                    <div className="text-[10px] text-green-600 font-bold mt-1">+12% vs last week</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-gray-400 text-[10px] font-black uppercase mb-1">Conversion Rate</div>
                    <div className="text-2xl font-black">3.8%</div>
                    <div className="text-[10px] text-blue-600 font-bold mt-1">Industry standard: 2.5%</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-gray-400 text-[10px] font-black uppercase mb-1">Active Now</div>
                    <div className="text-2xl font-black">1,402</div>
                    <div className="flex items-center gap-2 text-[10px] text-green-600 font-bold mt-1">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Live Users
                    </div>
                  </CardContent>
                </Card>
             </div>
          </div>
        );

      case 'Security':
        return (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black">Security Infrastructure</h2>
              <Button variant="outline" className="text-red-600 border-red-100 hover:bg-red-50 rounded-xl font-bold">
                Lock All Sessions
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader className="border-b dark:border-zinc-800">
                   <CardTitle className="text-sm font-black">Access Control Logs</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                   <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 dark:bg-zinc-900 text-gray-400 uppercase text-[10px] font-black">
                      <tr>
                        <th className="px-6 py-4">Event</th>
                        <th className="px-6 py-4">IP Address</th>
                        <th className="px-6 py-4">Result</th>
                        <th className="px-6 py-4">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y dark:divide-zinc-800">
                      {[
                        { event: 'Admin Login', ip: '103.22.11.4', res: 'Authorized', time: '2 mins ago' },
                        { event: 'API Key Rotated', ip: 'Internal', res: 'Success', time: '1 hour ago' },
                        { event: 'Brute Force Blocked', ip: '45.1.2.99', res: 'Blocked', time: '3 hours ago' },
                        { event: 'Large Export Init', ip: '103.22.11.4', res: 'Authorized', time: '5 hours ago' },
                      ].map((log, i) => (
                        <tr key={i} className="hover:bg-gray-50 dark:hover:bg-zinc-900/50">
                          <td className="px-6 py-4 font-bold">{log.event}</td>
                          <td className="px-6 py-4 font-mono text-xs opacity-60">{log.ip}</td>
                          <td className="px-6 py-4">
                            <Badge className={`${log.res === 'Authorized' || log.res === 'Success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'} border-none text-[10px]`}>
                              {log.res}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-gray-500 text-xs">{log.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="bg-zinc-900 text-white border-none shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm font-black flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-blue-400" /> System Integrity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-gray-400">DRM Status</span>
                        <Badge className="bg-green-500/20 text-green-400 border-none">ACTIVE</Badge>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-gray-400">Device Lock</span>
                        <Badge className="bg-green-500/20 text-green-400 border-none">ENABLED</Badge>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-gray-400">VPN Detection</span>
                        <Badge className="bg-blue-500/20 text-blue-400 border-none">MONITORING</Badge>
                     </div>
                     <div className="pt-4 border-t border-white/10 mt-4">
                        <p className="text-[10px] text-gray-500 font-medium">Last automated scan: Today, 04:00 AM. No vulnerabilities found.</p>
                     </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-black">Whitelisted Admins</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {['akash@rojgar.com', 'team@rojgar.com'].map(email => (
                      <div key={email} className="flex justify-between items-center">
                        <span className="text-xs font-medium">{email}</span>
                        <Lock className="h-3 w-3 text-gray-400" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      default:
        return <div className="p-12 text-center text-gray-500 font-bold">Coming Soon...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-zinc-950 flex -mx-4 sm:-mx-6 lg:-mx-8">
      {/* Sidebar */}
      <aside className="w-72 bg-white dark:bg-zinc-900 border-r dark:border-zinc-800 flex flex-col hidden lg:flex">        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {[
            { name: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
            { name: 'Students', icon: <Users className="h-4 w-4" /> },
            { name: 'Courses', icon: <BookOpen className="h-4 w-4" /> },
            { name: 'Test Series', icon: <FileText className="h-4 w-4" /> },
            { name: 'Payments', icon: <CreditCard className="h-4 w-4" /> },
            { name: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
            { name: 'Security', icon: <Lock className="h-4 w-4" /> },
          ].map((item) => (
            <button 
              key={item.name} 
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-[1.25rem] transition-all text-sm font-bold ${
                activeTab === item.name 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' 
                  : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800'
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t dark:border-zinc-800">
           <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black">A</div>
              <div>
                <p className="text-xs font-black">Super Admin</p>
                <p className="text-[10px] text-gray-500 font-medium">admin@rojgar.com</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight">{activeTab}</h1>
            <p className="text-sm text-gray-500 font-medium">Manage your platform resources and monitor performance.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="rounded-xl font-bold border-gray-200">
              Export CSV
            </Button>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}
